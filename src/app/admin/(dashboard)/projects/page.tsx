"use client";

import React, { useState, useEffect } from "react";
import { Plus, Search, Filter, MoreHorizontal, FileEdit, Trash, Loader2 } from "lucide-react";
import { Button, Input, Card, DataTable, Badge } from "@/components/admin/ui";
import { getAdminProjects, deleteProject, updateProjectStatus } from "@/app/admin/actions/projects";
import Link from "next/link";
import Image from "next/image";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "draft" | "published" | "archived">("all");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [statusUpdatingId, setStatusUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const response = await getAdminProjects();
      if (response.success && response.data) {
        // Shape it to pull the English title if available, else Arabic
        const shaped = response.data.map((p: any) => {
          const en = p.project_translations?.find((t: any) => t.locale === "en");
          const ar = p.project_translations?.find((t: any) => t.locale === "ar");
          return {
            ...p,
            displayTitle: en?.title || ar?.title || p.slug
          };
        });
        setProjects(shaped);
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this project? This action cannot be undone.")) return;
    
    setDeletingId(id);
    try {
      await deleteProject(id);
      setProjects(projects.filter(p => p.id !== id));
    } catch (err: any) {
      alert(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  const handleStatusChange = async (id: string, newStatus: "draft" | "published" | "archived") => {
    setStatusUpdatingId(id);
    try {
      await updateProjectStatus(id, newStatus);
      setProjects(projects.map(p => p.id === id ? { ...p, status: newStatus } : p));
    } catch (err: any) {
      alert(err.message);
    } finally {
      setStatusUpdatingId(null);
    }
  };

  const filteredProjects = projects.filter(p => {
    const matchesSearch = p.displayTitle.toLowerCase().includes(search.toLowerCase()) || p.slug.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = filterStatus === "all" ? true : p.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black font-bricolage text-brand-white mb-2">Projects</h1>
          <p className="text-brand-gray">Manage your portfolio projects.</p>
        </div>
        <Link href="/admin/projects/new">
          <Button className="gap-2">
            <Plus className="h-4 w-4" /> Add Project
          </Button>
        </Link>
      </div>

      <Card>
        <div className="p-4 border-b border-brand-gray/10 flex flex-wrap gap-4 items-center justify-between">
          <div className="relative w-full max-w-xs">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-gray/50" />
            <Input 
              placeholder="Search projects..." 
              className="pl-9 bg-brand-black-pure/50"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2 bg-brand-black-pure/50 p-1 rounded-md border border-brand-gray/10">
            <button
              onClick={() => setFilterStatus("all")}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors ${filterStatus === "all" ? "bg-brand-gray/10 text-brand-white" : "text-brand-gray/50 hover:text-brand-white"}`}
            >
              All
            </button>
            <button
              onClick={() => setFilterStatus("draft")}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors ${filterStatus === "draft" ? "bg-brand-gray/10 text-brand-white" : "text-brand-gray/50 hover:text-brand-white"}`}
            >
              Draft
            </button>
            <button
              onClick={() => setFilterStatus("published")}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors ${filterStatus === "published" ? "bg-brand-gray/10 text-brand-white" : "text-brand-gray/50 hover:text-brand-white"}`}
            >
              Published
            </button>
            <button
              onClick={() => setFilterStatus("archived")}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors ${filterStatus === "archived" ? "bg-brand-gray/10 text-brand-white" : "text-brand-gray/50 hover:text-brand-white"}`}
            >
              Archived
            </button>
          </div>
        </div>
        
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 text-brand-orange animate-spin" />
          </div>
        ) : (
          <DataTable 
            className="border-0 rounded-none"
            data={filteredProjects}
            columns={[
              { 
                header: "Project", 
                cell: (item) => (
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded bg-brand-black-pure border border-brand-gray/20 flex items-center justify-center font-bold text-brand-orange overflow-hidden relative">
                      {item.cover_image_url ? (
                        <Image src={item.cover_image_url} alt={item.displayTitle} fill className="object-cover" unoptimized />
                      ) : (
                        item.displayTitle.charAt(0)
                      )}
                    </div>
                    <div>
                      <div className="font-medium text-brand-white">{item.displayTitle}</div>
                      <div className="text-xs text-brand-gray mt-1">{item.client_name || item.slug}</div>
                    </div>
                  </div>
                )
              },
              { header: "Category", accessorKey: "category" },
              { header: "Year", accessorKey: "project_year" },
              { 
                header: "Status", 
                cell: (item) => (
                  <select
                    className={`bg-brand-black-pure border rounded px-2 py-1 text-xs focus:outline-none focus:border-brand-orange ${
                      item.status === 'published' ? 'border-green-500/30 text-green-400' :
                      item.status === 'archived' ? 'border-brand-gray/30 text-brand-gray' :
                      'border-yellow-500/30 text-yellow-400'
                    }`}
                    value={item.status}
                    onChange={(e) => handleStatusChange(item.id, e.target.value as any)}
                    disabled={statusUpdatingId === item.id}
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="archived">Archived</option>
                  </select>
                )
              },
              { 
                header: "Featured", 
                cell: (item) => (
                  item.featured ? <Badge variant="warning">Featured</Badge> : <span className="text-brand-gray/50">-</span>
                )
              },
              { 
                header: "Updated", 
                cell: (item) => (
                  <span className="text-brand-gray text-sm">
                    {new Date(item.updated_at).toLocaleDateString()}
                  </span>
                )
              },
              { 
                header: "", 
                className: "w-[80px]",
                cell: (item) => (
                  <div className="flex items-center gap-2 justify-end">
                    <Link href={`/admin/projects/${item.id}`}>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-brand-gray hover:text-brand-white">
                        <FileEdit className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 text-brand-gray hover:text-red-400"
                      onClick={() => handleDelete(item.id)}
                      disabled={deletingId === item.id}
                    >
                      {deletingId === item.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash className="h-4 w-4" />}
                    </Button>
                  </div>
                )
              }
            ]}
          />
        )}
      </Card>
    </div>
  );
}
