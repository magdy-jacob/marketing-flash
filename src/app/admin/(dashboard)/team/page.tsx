"use client";

import React, { useState, useEffect } from "react";
import { Plus, Search, FileEdit, Trash, GripVertical, Loader2 } from "lucide-react";
import { Button, Input, Card, DataTable, Badge } from "@/components/admin/ui";
import { TeamMemberEditor } from "@/components/admin/team/TeamMemberEditor";
import { getAdminTeamMembers, createTeamMember, updateTeamMember, deleteTeamMember } from "@/app/admin/actions/team";
import Image from "next/image";

export default function TeamPage() {
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterActive, setFilterActive] = useState<"all" | "visible" | "hidden">("all");
  
  const [showEditor, setShowEditor] = useState(false);
  const [editingMember, setEditingMember] = useState<any | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    setLoading(true);
    try {
      const response = await getAdminTeamMembers();
      if (response.success && response.data) {
        // Shape it for the editor
        const shaped = response.data.map((m: any) => {
          const ar = m.team_member_translations?.find((t: any) => t.locale === "ar") || {};
          const en = m.team_member_translations?.find((t: any) => t.locale === "en") || {};
          return { ...m, ar, en };
        });
        setMembers(shaped);
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleSave = async (data: any) => {
    if (editingMember) {
      const res = await updateTeamMember(editingMember.id, data);
      if (!res.success) throw new Error(res.error);
    } else {
      const res = await createTeamMember(data);
      if (!res.success) throw new Error(res.error);
    }
    await fetchMembers();
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this team member?")) return;
    
    setDeletingId(id);
    try {
      const res = await deleteTeamMember(id);
      if (!res.success) throw new Error(res.error);
      setMembers(members.filter(m => m.id !== id));
    } catch (err: any) {
      alert(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  const openNew = () => {
    setEditingMember(null);
    setShowEditor(true);
  };

  const openEdit = (member: any) => {
    setEditingMember(member);
    setShowEditor(true);
  };

  const filteredMembers = members.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(search.toLowerCase());
    const matchesVisibility = filterActive === "all" ? true : (filterActive === "visible" ? m.is_active : !m.is_active);
    return matchesSearch && matchesVisibility;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black font-bricolage text-brand-white mb-2">Team Members</h1>
          <p className="text-brand-gray">Manage team profiles and order.</p>
        </div>
        <Button className="gap-2" onClick={openNew}>
          <Plus className="h-4 w-4" /> Add Member
        </Button>
      </div>

      <Card>
        <div className="p-4 border-b border-brand-gray/10 flex flex-wrap gap-4 items-center justify-between">
          <div className="relative w-full max-w-xs">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-gray/50" />
            <Input 
              placeholder="Search members..." 
              className="pl-9 bg-brand-black-pure/50"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2 bg-brand-black-pure/50 p-1 rounded-md border border-brand-gray/10">
            <button
              onClick={() => setFilterActive("all")}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors ${filterActive === "all" ? "bg-brand-gray/10 text-brand-white" : "text-brand-gray/50 hover:text-brand-white"}`}
            >
              All
            </button>
            <button
              onClick={() => setFilterActive("visible")}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors ${filterActive === "visible" ? "bg-brand-gray/10 text-brand-white" : "text-brand-gray/50 hover:text-brand-white"}`}
            >
              Visible
            </button>
            <button
              onClick={() => setFilterActive("hidden")}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors ${filterActive === "hidden" ? "bg-brand-gray/10 text-brand-white" : "text-brand-gray/50 hover:text-brand-white"}`}
            >
              Hidden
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
            data={filteredMembers}
            columns={[
              {
                header: "",
                className: "w-10 px-4",
                cell: (item) => (
                  <div className="text-brand-gray/50 text-xs font-mono text-center">
                    {item.sort_order}
                  </div>
                )
              },
              { 
                header: "Member", 
                cell: (item) => (
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-brand-black-pure border border-brand-gray/20 flex items-center justify-center font-bold text-brand-orange overflow-hidden relative">
                      {item.image_url ? (
                        <Image src={item.image_url} alt={item.name} fill className="object-cover" unoptimized />
                      ) : (
                        item.name.charAt(0)
                      )}
                    </div>
                    <div>
                      <div className="font-medium text-brand-white">{item.name}</div>
                      <div className="text-xs text-brand-gray mt-1">{item.en?.role || item.ar?.role || "No role"}</div>
                    </div>
                  </div>
                )
              },
              { 
                header: "Translations", 
                cell: (item) => (
                  <div className="flex gap-2">
                    <Badge variant={item.en?.role ? "outline" : "default"} className={!item.en?.role ? "opacity-30" : ""}>EN</Badge>
                    <Badge variant={item.ar?.role ? "outline" : "default"} className={!item.ar?.role ? "opacity-30" : ""}>AR</Badge>
                  </div>
                )
              },
              { 
                header: "Visibility", 
                cell: (item) => (
                  <Badge variant={item.is_active ? "success" : "default"}>
                    {item.is_active ? "Visible" : "Hidden"}
                  </Badge>
                )
              },
              { 
                header: "", 
                className: "w-[80px]",
                cell: (item) => (
                  <div className="flex items-center gap-2 justify-end">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-brand-gray hover:text-brand-white" onClick={() => openEdit(item)}>
                      <FileEdit className="h-4 w-4" />
                    </Button>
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

      {showEditor && (
        <TeamMemberEditor
          initialData={editingMember}
          maxSortOrder={members.length > 0 ? Math.max(...members.map(m => m.sort_order)) : 0}
          onClose={() => setShowEditor(false)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
