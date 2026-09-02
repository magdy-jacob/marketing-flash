"use server";

import { createClient } from "@/lib/supabase/server";
import { withAdminAction } from "@/lib/auth-utils";
import { revalidatePath } from "next/cache";

export async function uploadMedia(formData: FormData) {
  return withAdminAction(async (user) => {
    const file = formData.get("file") as File;
    const bucket = formData.get("bucket") as string || "site-media"; // site-media, project-media, team-media

    if (!file) {
      throw new Error("No file provided");
    }

    const supabase = (await createClient()) as any;

    // Generate safe storage path
    const fileExtension = file.name.split('.').pop()?.toLowerCase();
    const safeName = file.name.replace(/[^a-zA-Z0-9.\-_]/g, "").toLowerCase();
    const uuid = crypto.randomUUID();
    const storagePath = `${uuid}-${safeName}`;

    // 1. Upload to Supabase Storage
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(storagePath, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      throw new Error(`Upload failed: ${uploadError.message}`);
    }

    // 2. Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from(bucket)
      .getPublicUrl(storagePath);

    // Determine type
    const mimeType = file.type;
    const fileType = mimeType.startsWith("image/") ? "image" : mimeType.startsWith("video/") ? "video" : "document";

    // 3. Insert into public.media
    const { data: mediaData, error: dbError } = await supabase
      .from("media")
      .insert({
        file_name: safeName,
        storage_path: storagePath,
        public_url: publicUrl,
        file_type: fileType,
        mime_type: mimeType,
        file_size: file.size,
        created_by: user.id
      })
      .select()
      .single();

    if (dbError) {
      // Rollback storage if db insert fails
      await supabase.storage.from(bucket).remove([storagePath]);
      throw new Error(`Database insert failed: ${dbError.message}`);
    }

    // Log Activity
    await supabase.from("activity_logs").insert({
      admin_id: user.id,
      action: "media_uploaded",
      entity_type: "media",
      entity_id: mediaData.id,
      metadata: { file_name: safeName, bucket }
    });

    revalidatePath("/admin/media");
    
    return mediaData;
  });
}

export async function deleteMedia(id: string, bucket: string = "site-media") {
  return withAdminAction(async (user) => {
    const supabase = (await createClient()) as any;

    // Fetch the media record
    const { data: mediaRecord, error: fetchError } = await supabase
      .from("media")
      .select("storage_path, public_url")
      .eq("id", id)
      .single();

    if (fetchError || !mediaRecord) {
      throw new Error("Media record not found");
    }

    // Reference checks (Safe deletion)
    const [projectCoverCheck, projectMediaCheck, teamImageCheck] = await Promise.all([
      supabase.from("projects").select("id").eq("cover_image_url", mediaRecord.public_url).limit(1),
      supabase.from("project_media").select("id").eq("public_url", mediaRecord.public_url).limit(1),
      supabase.from("team_members").select("id").eq("image_url", mediaRecord.public_url).limit(1),
    ]);

    if (
      (projectCoverCheck.data && projectCoverCheck.data.length > 0) ||
      (projectMediaCheck.data && projectMediaCheck.data.length > 0) ||
      (teamImageCheck.data && teamImageCheck.data.length > 0)
    ) {
      throw new Error("Cannot delete media. It is currently in use by projects or team members.");
    }

    // 1. Delete from DB
    const { error: dbError } = await supabase.from("media").delete().eq("id", id);
    if (dbError) throw new Error(`Database deletion failed: ${dbError.message}`);

    // 2. Delete from Storage
    const { error: storageError } = await supabase.storage.from(bucket).remove([mediaRecord.storage_path]);
    
    if (storageError) {
      console.warn("Storage deletion failed, but DB record was removed:", storageError);
    }

    // Log Activity
    await supabase.from("activity_logs").insert({
      admin_id: user.id,
      action: "media_deleted",
      entity_type: "media",
      entity_id: id,
      metadata: { storage_path: mediaRecord.storage_path }
    });

    revalidatePath("/admin/media");
    return true;
  });
}
