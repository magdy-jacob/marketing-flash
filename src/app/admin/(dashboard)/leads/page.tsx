"use client";

import React, { useState, useEffect } from "react";
import { Search, Filter, Mail, Phone, Globe, Calendar, X, Building, Link as LinkIcon, DollarSign, Target, AlignLeft, Send, PenTool } from "lucide-react";
import { Button, Input, Card, DataTable, Badge } from "@/components/admin/ui";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { getAdminLeads, updateLeadStatus, updateLeadNotes } from "@/app/admin/actions/leads";
import { Database } from "@/types/database";

type Lead = Database["public"]["Tables"]["leads"]["Row"];

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filteredLeads, setFilteredLeads] = useState<Lead[]>([]);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [isUpdating, setIsUpdating] = useState(false);
  const [internalNotes, setInternalNotes] = useState("");

  const fetchLeads = async () => {
    try {
      setIsLoading(true);
      const res = await getAdminLeads();
      if (res.success && res.data) {
        setLeads(res.data.leads);
        setFilteredLeads(res.data.leads);
      } else {
        console.error("Failed to fetch leads:", res.error);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  useEffect(() => {
    let result = leads;
    if (statusFilter !== "all") {
      result = result.filter(l => l.status === statusFilter);
    }
    if (search) {
      const s = search.toLowerCase();
      result = result.filter(l => 
        l.name.toLowerCase().includes(s) || 
        l.email?.toLowerCase().includes(s) || 
        l.company?.toLowerCase().includes(s)
      );
    }
    setFilteredLeads(result);
  }, [search, statusFilter, leads]);

  useEffect(() => {
    if (selectedLead) {
      setInternalNotes(selectedLead.internal_notes || "");
    }
  }, [selectedLead]);

  const handleStatusChange = async (newStatus: string) => {
    if (!selectedLead) return;
    setIsUpdating(true);
    try {
      await updateLeadStatus(selectedLead.id, newStatus);
      // Optimistic update
      const updated = { ...selectedLead, status: newStatus };
      setSelectedLead(updated);
      setLeads(leads.map(l => l.id === updated.id ? updated : l));
    } catch (err) {
      console.error(err);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedLead) return;
    setIsUpdating(true);
    try {
      await updateLeadNotes(selectedLead.id, internalNotes);
      const updated = { ...selectedLead, internal_notes: internalNotes };
      setSelectedLead(updated);
      setLeads(leads.map(l => l.id === updated.id ? updated : l));
      alert("Notes saved successfully");
    } catch (err) {
      console.error(err);
      alert("Failed to save notes");
    } finally {
      setIsUpdating(false);
    }
  };

  const parseMetadata = (meta: any) => {
    if (!meta) return {};
    if (typeof meta === 'string') {
      try { return JSON.parse(meta); } catch { return {}; }
    }
    return meta;
  };

  return (
    <div className="space-y-6 relative h-full">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black font-bricolage text-brand-white mb-2">Leads</h1>
          <p className="text-brand-gray">Manage and track your project inquiries.</p>
        </div>
      </div>

      <div className="flex flex-col xl:flex-row gap-6">
        <Card className={cn("transition-all duration-300", selectedLead ? "xl:w-2/3" : "w-full")}>
          <div className="p-4 border-b border-brand-gray/10 flex flex-wrap gap-4 items-center justify-between">
            <div className="relative w-full max-w-xs">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-gray/50" />
              <Input 
                placeholder="Search leads..." 
                className="pl-9 bg-brand-black-pure/50" 
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <div className="flex gap-2 items-center">
              <Filter className="h-4 w-4 text-brand-gray" />
              <select 
                className="bg-brand-black-pure/50 border border-brand-gray/20 rounded-md px-3 py-1.5 text-sm text-brand-white focus:outline-none"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Statuses</option>
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="qualified">Qualified</option>
                <option value="won">Won</option>
                <option value="lost">Lost</option>
                <option value="spam">Spam</option>
              </select>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            {isLoading ? (
              <div className="p-8 text-center text-brand-gray">Loading leads...</div>
            ) : filteredLeads.length === 0 ? (
              <div className="p-8 text-center text-brand-gray">No leads found.</div>
            ) : (
              <DataTable 
                className="border-0 rounded-none"
                data={filteredLeads}
                onRowClick={(row) => setSelectedLead(row)}
                columns={[
                  { 
                    header: "Contact", 
                    cell: (item: Lead) => (
                      <div>
                        <div className="font-medium text-brand-white">{item.name}</div>
                        <div className="text-xs text-brand-gray mt-1">{item.company || "-"}</div>
                      </div>
                    )
                  },
                  { 
                    header: "Service", 
                    cell: (item: Lead) => <span className="text-brand-gray text-sm">{item.service || "-"}</span> 
                  },
                  { 
                    header: "Status", 
                    cell: (item: Lead) => {
                      const variants: Record<string, "success"|"warning"|"danger"|"default"> = {
                        "new": "warning",
                        "contacted": "default",
                        "qualified": "default",
                        "won": "success",
                        "lost": "danger",
                        "spam": "danger"
                      };
                      return <Badge variant={variants[item.status || "new"] || "default"}>{item.status?.toUpperCase() || "NEW"}</Badge>;
                    }
                  },
                  { 
                    header: "Source", 
                    cell: (item: Lead) => <span className="text-brand-gray text-sm">{item.source || "-"}</span>,
                    className: "hidden md:table-cell" 
                  },
                  { 
                    header: "Date", 
                    cell: (item: Lead) => <span className="text-brand-gray text-sm">{new Date(item.created_at || "").toLocaleDateString()}</span>,
                    className: "text-brand-gray" 
                  }
                ]}
              />
            )}
          </div>
        </Card>

        {/* Lead Details Drawer/Sidebar */}
        {selectedLead && (
          <Card className="xl:w-1/3 xl:sticky xl:top-24 self-start animate-in slide-in-from-right-8 duration-300 max-h-[80vh] overflow-y-auto">
            <div className="sticky top-0 z-10 p-4 border-b border-brand-gray/10 flex items-center justify-between bg-brand-black-pure/90 backdrop-blur-sm">
              <h3 className="font-semibold text-brand-white">Lead Details</h3>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-brand-gray hover:text-brand-white" onClick={() => setSelectedLead(null)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="p-6 space-y-8">
              
              {/* Header Info */}
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-full bg-brand-gray/10 flex items-center justify-center font-bold text-2xl text-brand-white border border-brand-gray/20">
                  {selectedLead.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="text-xl font-bold text-brand-white">{selectedLead.name}</div>
                  <div className="text-sm text-brand-gray flex items-center gap-2 mt-1">
                    <Building className="h-3 w-3" /> {selectedLead.company || "No Company"}
                  </div>
                </div>
              </div>

              {/* Status Actions */}
              <div className="flex gap-2 flex-wrap">
                <select 
                  className="bg-brand-black-pure border border-brand-gray/20 rounded-md px-3 py-2 text-sm text-brand-white focus:outline-none flex-1 min-w-[120px]"
                  value={selectedLead.status || "new"}
                  onChange={(e) => handleStatusChange(e.target.value)}
                  disabled={isUpdating}
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="qualified">Qualified</option>
                  <option value="won">Won</option>
                  <option value="lost">Lost</option>
                  <option value="spam">Spam</option>
                </select>
                {selectedLead.status === "new" && (
                  <Button 
                    onClick={() => handleStatusChange("contacted")} 
                    disabled={isUpdating}
                    className="bg-brand-orange text-white hover:bg-orange-600 flex-1"
                  >
                    Mark Contacted
                  </Button>
                )}
              </div>

              {/* Contact Information */}
              <div className="space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-gray/50 border-b border-brand-gray/10 pb-2">Contact Information</h4>
                
                <div className="flex items-center gap-3 text-sm text-brand-gray">
                  <Mail className="h-4 w-4 shrink-0" />
                  <a href={`mailto:${selectedLead.email}`} className="hover:text-brand-orange transition-colors break-all">
                    {selectedLead.email || "-"}
                  </a>
                </div>
                <div className="flex items-center gap-3 text-sm text-brand-gray">
                  <Phone className="h-4 w-4 shrink-0" />
                  <a href={`tel:${selectedLead.phone}`} className="hover:text-brand-orange transition-colors">
                    {selectedLead.phone || "-"}
                  </a>
                </div>
                <div className="flex items-center gap-3 text-sm text-brand-gray">
                  <Globe className="h-4 w-4 shrink-0" />
                  <span className="uppercase">{selectedLead.locale || "EN"}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-brand-gray">
                  <Calendar className="h-4 w-4 shrink-0" />
                  <span>{new Date(selectedLead.created_at || "").toLocaleString()}</span>
                </div>
              </div>

              {/* Project Information (from Metadata) */}
              <div className="space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-gray/50 border-b border-brand-gray/10 pb-2">Project Information</h4>
                
                {(() => {
                  const meta = parseMetadata(selectedLead.metadata);
                  return (
                    <div className="space-y-4">
                      {meta.industry && (
                        <div className="bg-brand-black-pure rounded-lg p-3 border border-brand-gray/10">
                          <p className="text-xs text-brand-gray mb-1">Industry</p>
                          <p className="text-sm text-brand-white">{meta.industry}</p>
                        </div>
                      )}
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-brand-black-pure rounded-lg p-3 border border-brand-gray/10">
                          <p className="text-xs text-brand-gray mb-1 flex items-center gap-1"><DollarSign className="w-3 h-3"/> Budget</p>
                          <p className="text-sm text-brand-white">{selectedLead.budget || meta.budget || "-"}</p>
                        </div>
                        <div className="bg-brand-black-pure rounded-lg p-3 border border-brand-gray/10">
                          <p className="text-xs text-brand-gray mb-1 flex items-center gap-1"><Calendar className="w-3 h-3"/> Timeline</p>
                          <p className="text-sm text-brand-white">{meta.timeline || "-"}</p>
                        </div>
                      </div>

                      {meta.primaryServices?.length > 0 && (
                        <div>
                          <p className="text-xs text-brand-gray mb-2">Primary Services</p>
                          <div className="flex flex-wrap gap-2">
                            {meta.primaryServices.map((s: string) => (
                              <Badge key={s} variant="default" className="text-xs">{s}</Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      {meta.goals?.length > 0 && (
                        <div>
                          <p className="text-xs text-brand-gray mb-2 flex items-center gap-1"><Target className="w-3 h-3"/> Goals</p>
                          <ul className="list-disc list-inside text-sm text-brand-white space-y-1">
                            {meta.goals.map((g: string) => (
                              <li key={g}>{g}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {(selectedLead.message || meta.goalDetails || meta.description || meta.notes) && (
                        <div>
                          <p className="text-xs text-brand-gray mb-2 flex items-center gap-1"><AlignLeft className="w-3 h-3"/> Project Description & Notes</p>
                          <div className="text-sm text-brand-white bg-brand-black-pure p-3 rounded-lg border border-brand-gray/10 space-y-3">
                            {meta.goalDetails && <div><strong className="text-brand-gray block text-xs">Goal Details:</strong> {meta.goalDetails}</div>}
                            {meta.description && <div><strong className="text-brand-gray block text-xs">Description:</strong> {meta.description}</div>}
                            {selectedLead.message && <div><strong className="text-brand-gray block text-xs">Message:</strong> {selectedLead.message}</div>}
                            {meta.notes && <div><strong className="text-brand-gray block text-xs">Additional Notes:</strong> {meta.notes}</div>}
                          </div>
                        </div>
                      )}

                      {(meta.website || meta.social) && (
                        <div>
                          <p className="text-xs text-brand-gray mb-2">Digital Presence</p>
                          <div className="space-y-2">
                            {meta.website && (
                              <a href={meta.website.startsWith('http') ? meta.website : `https://${meta.website}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-brand-orange hover:underline break-all">
                                <LinkIcon className="w-3 h-3" /> {meta.website}
                              </a>
                            )}
                            {meta.social && (
                              <div className="flex items-start gap-2 text-sm text-brand-white">
                                <Globe className="w-3 h-3 mt-1 text-brand-gray" /> 
                                <span className="break-all">{meta.social}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })()}
              </div>

              {/* Submission Details */}
              <div className="space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-gray/50 border-b border-brand-gray/10 pb-2">Submission Context</h4>
                <div className="bg-brand-black-pure rounded-lg p-3 border border-brand-gray/10 text-xs text-brand-gray space-y-2">
                  <div className="flex justify-between">
                    <span>Source:</span>
                    <span className="text-brand-white">{selectedLead.source || "Direct"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Landing Page:</span>
                    <span className="text-brand-white truncate max-w-[200px]" title={selectedLead.landing_page || ""}>
                      {selectedLead.landing_page ? (selectedLead.landing_page.startsWith('http') ? new URL(selectedLead.landing_page).pathname : selectedLead.landing_page) : "-"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Visitor ID:</span>
                    <span className="text-brand-white font-mono text-[10px]">{selectedLead.visitor_id || "-"}</span>
                  </div>
                </div>
              </div>

              {/* Internal Admin Notes */}
              <div className="space-y-3 pb-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-gray/50 border-b border-brand-gray/10 pb-2 flex items-center gap-2">
                  <PenTool className="w-3 h-3" /> Internal Notes
                </h4>
                <textarea 
                  value={internalNotes}
                  onChange={(e) => setInternalNotes(e.target.value)}
                  placeholder="Add private notes about this lead..."
                  className="w-full bg-brand-black-pure border border-brand-gray/20 rounded-md p-3 text-sm text-brand-white focus:outline-none focus:border-brand-orange min-h-[100px] resize-y"
                />
                <Button 
                  onClick={handleSaveNotes}
                  disabled={isUpdating || internalNotes === (selectedLead.internal_notes || "")}
                  variant="outline"
                  size="sm"
                  className="w-full"
                >
                  {isUpdating ? "Saving..." : "Save Notes"}
                </Button>
              </div>

            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
