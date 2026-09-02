"use client";

import React, { useState, useEffect } from "react";
import { ProjectEditor } from "@/components/admin/projects/ProjectEditor";
import { createProject } from "@/app/admin/actions/projects";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function NewProjectPage() {
  const [maxSortOrder, setMaxSortOrder] = useState(0);

  useEffect(() => {
    // Fetch max sort order
    supabase
      .from("projects")
      .select("sort_order")
      .order("sort_order", { ascending: false })
      .limit(1)
      .then(({ data }) => {
        if (data && data.length > 0) {
          setMaxSortOrder(data[0].sort_order);
        }
      });
  }, []);

  return (
    <ProjectEditor 
      maxSortOrder={maxSortOrder} 
      onSave={async (data) => {
        const result = await createProject(data);
        if (!result.success) throw new Error(result.error);
      }} 
    />
  );
}
