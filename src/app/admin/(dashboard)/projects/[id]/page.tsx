"use client";

import React, { useState, useEffect } from "react";
import { ProjectEditor } from "@/components/admin/projects/ProjectEditor";
import { updateProject } from "@/app/admin/actions/projects";
import { createClient } from "@supabase/supabase-js";
import { Loader2 } from "lucide-react";
import { useParams } from "next/navigation";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function EditProjectPage() {
  const params = useParams();
  const id = params.id as string;
  
  const [loading, setLoading] = useState(true);
  const [projectData, setProjectData] = useState<any>(null);

  useEffect(() => {
    if (id) fetchProject();
  }, [id]);

  const fetchProject = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("projects")
      .select(`
        *,
        project_translations (
          locale, title, short_description, description, challenge, solution, results, testimonial, testimonial_author, content
        )
      `)
      .eq("id", id)
      .single();
    
    if (data) {
      const ar = data.project_translations.find((t: any) => t.locale === "ar") || {};
      const en = data.project_translations.find((t: any) => t.locale === "en") || {};
      setProjectData({ ...data, ar, en });
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="h-10 w-10 text-brand-orange animate-spin" />
      </div>
    );
  }

  if (!projectData) {
    return <div className="p-8 text-center text-brand-gray">Project not found.</div>;
  }

  return (
    <ProjectEditor 
      initialData={projectData}
      maxSortOrder={projectData.sort_order}
      onSave={async (data) => {
        const result = await updateProject(id, data);
        if (!result.success) throw new Error(result.error);
      }} 
    />
  );
}
