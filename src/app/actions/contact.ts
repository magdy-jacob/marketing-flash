"use server";

import { createClient } from "@supabase/supabase-js";
import { Locale } from "@/data/types";

export async function submitContactForm(formData: any, lang: Locale, sourceUrl: string) {
  // Create a per-invocation anon client — public action, no auth required.
  // No Database generic: the leads table is not yet typed in database.ts,
  // so the plain client avoids a `never` type error on .from("leads").
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  ) as any;

  try {
    const {
      name,
      email,
      phone,
      company,
      industry,
      timeline,
      budget,
      contactMethod,
      primaryServices,
      supportingServices,
      goals,
      goalDetails,
      website,
      social,
      description,
      notes,
    } = formData;

    // Build the primary string service/budget (for quick dashboard columns if they were used before)
    // or rely on metadata
    const mainService = primaryServices?.[0] || supportingServices?.[0] || "";

    const { data, error } = await supabase
      .from("leads")
      .insert({
        name,
        email: email || null,
        phone: phone || null,
        company: company || null,
        service: mainService || null,
        budget: budget || null,
        message: description || notes || null,
        locale: lang,
        source: "Contact Form",
        landing_page: sourceUrl,
        status: "new",
        metadata: {
          industry,
          timeline,
          contactMethod,
          primaryServices,
          supportingServices,
          goals,
          goalDetails,
          website,
          social,
          notes
        }
      })
      .select()
      .single();

    if (error) {
      console.error("Error inserting lead:", error);
      return { success: false, error: "Failed to submit lead" };
    }

    return { success: true, lead: data };
  } catch (err: any) {
    console.error("Unexpected error in submitContactForm:", err);
    return { success: false, error: "Unexpected error" };
  }
}
