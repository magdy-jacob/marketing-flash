"use client";

import React, { useState, useEffect } from "react";
import { getVisitorJourney } from "@/app/admin/actions/analytics";
import { X, Clock, MapPin, Monitor, MousePointerClick, MessageSquare, AlertCircle } from "lucide-react";
import { formatDateForDisplay, formatTimeForDisplay } from "@/lib/date-utils";

interface VisitorJourneyDrawerProps {
  visitorId: string | null;
  isOpen: boolean;
  onClose: () => void;
}

export function VisitorJourneyDrawer({ visitorId, isOpen, onClose }: VisitorJourneyDrawerProps) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && visitorId) {
      setLoading(true);
      setError(null);
      getVisitorJourney(visitorId)
        .then(res => setData(res))
        .catch(err => setError(err.message))
        .finally(() => setLoading(false));
    } else {
      setData(null);
    }
  }, [isOpen, visitorId]);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-[#0a0a0a]/80 z-40 backdrop-blur-sm" onClick={onClose} />
      
      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-full max-w-xl bg-[#111111] z-50 overflow-y-auto border-l border-brand-gray/10 shadow-2xl transition-transform duration-300 transform translate-x-0">
        <div className="p-6">
          <div className="flex items-center justify-between border-b border-brand-gray/10 pb-4 mb-6">
            <h2 className="text-xl font-bricolage text-brand-white">Visitor Journey</h2>
            <button onClick={onClose} className="text-brand-gray hover:text-brand-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20 text-brand-orange">
               Loading journey...
            </div>
          ) : error ? (
            <div className="text-red-500 py-10 flex items-center gap-2">
              <AlertCircle className="w-5 h-5" /> {error}
            </div>
          ) : data ? (
            <div className="space-y-8">
              {/* Visitor Summary */}
              <div className="bg-[#1a1a1a] rounded-lg p-5 border border-brand-gray/10">
                 <h3 className="text-sm font-semibold text-brand-gray mb-4 uppercase tracking-wider">Visitor Profile</h3>
                 <div className="grid grid-cols-2 gap-4 text-sm">
                   <div>
                     <span className="text-brand-gray/60 block text-xs">First Seen</span>
                     <span className="text-brand-white">{formatDateForDisplay(data.visitor?.first_seen_at)}</span>
                   </div>
                   <div>
                     <span className="text-brand-gray/60 block text-xs">Country</span>
                     <span className="text-brand-white flex items-center gap-2"><MapPin className="w-3 h-3" /> {data.visitor?.country || "Unknown"}</span>
                   </div>
                   <div>
                     <span className="text-brand-gray/60 block text-xs">Device</span>
                     <span className="text-brand-white flex items-center gap-2"><Monitor className="w-3 h-3" /> {data.visitor?.device_type || "Unknown"} {data.visitor?.browser ? `- ${data.visitor.browser}` : ''}</span>
                   </div>
                   <div>
                     <span className="text-brand-gray/60 block text-xs">ID</span>
                     <span className="text-brand-white font-mono text-[10px]">{data.visitor?.id}</span>
                   </div>
                 </div>
              </div>

              {/* Lead Information */}
              {data.leads?.length > 0 && (
                <div className="bg-[#ef8819]/10 rounded-lg p-5 border border-[#ef8819]/20">
                   <h3 className="text-sm font-semibold text-[#ef8819] mb-4 flex items-center gap-2"><MessageSquare className="w-4 h-4" /> Converted to Lead</h3>
                   {data.leads.map((lead: any) => (
                     <div key={lead.id} className="text-sm space-y-2">
                       <p><span className="text-brand-gray">Name:</span> <span className="text-brand-white">{lead.name}</span></p>
                       <p><span className="text-brand-gray">Email:</span> <span className="text-brand-white">{lead.email || '-'}</span></p>
                       <p><span className="text-brand-gray">Status:</span> <span className="text-brand-white uppercase">{lead.status}</span></p>
                       <p><span className="text-brand-gray">Converted on:</span> <span className="text-brand-white">{formatDateForDisplay(lead.created_at)}</span></p>
                     </div>
                   ))}
                </div>
              )}

              {/* Timeline (Sessions, PageViews, Events) */}
              <div>
                <h3 className="text-sm font-semibold text-brand-gray mb-6 uppercase tracking-wider">Activity Timeline</h3>
                
                {(!data.sessions || data.sessions.length === 0) ? (
                  <div className="text-brand-gray text-sm">No recorded sessions.</div>
                ) : (
                  <div className="relative border-l border-brand-gray/20 ml-3 space-y-8 pb-10">
                     {data.sessions?.map((session: any) => {
                       // Get events and pageviews for this session
                       const sViews = data.pageViews?.filter((pv: any) => pv.session_id === session.id) || [];
                       const sEvents = data.events?.filter((e: any) => e.session_id === session.id) || [];
                       
                       // Combine and sort chronological
                       const timelineItems = [...sViews, ...sEvents].sort((a, b) => {
                          const timeA = new Date(a.entered_at || a.created_at).getTime();
                          const timeB = new Date(b.entered_at || b.created_at).getTime();
                          return timeA - timeB;
                       });
  
                       return (
                         <div key={session.id} className="relative pl-6">
                           <div className="absolute -left-1.5 top-1 w-3 h-3 bg-brand-orange rounded-full" />
                           <div className="mb-4">
                             <h4 className="text-brand-white font-medium">Session Started</h4>
                             <p className="text-xs text-brand-gray">{formatDateForDisplay(session.started_at)} at {formatTimeForDisplay(session.started_at)}</p>
                             {session.referrer && (
                               <p className="text-xs text-brand-gray mt-1">Referrer: <span className="text-brand-white">{session.referrer}</span></p>
                             )}
                             {session.landing_page && (
                               <p className="text-xs text-brand-gray mt-1">Landed on: <span className="text-brand-white font-mono">{session.landing_page}</span></p>
                             )}
                           </div>
  
                           <div className="space-y-4 pl-4 border-l border-dashed border-brand-gray/20">
                              {timelineItems.length === 0 && (
                                <p className="text-brand-gray text-xs">No pages or events recorded.</p>
                              )}
                              {timelineItems.map((item: any, i) => (
                                <div key={item.id || i} className="relative">
                                  <div className="absolute -left-[21px] top-1.5 w-2 h-2 bg-brand-gray/50 rounded-full" />
                                  <div className="bg-[#1a1a1a] p-3 rounded text-sm border border-brand-gray/5">
                                    {item.path ? (
                                      // It's a PageView
                                      <div className="flex items-start justify-between">
                                        <div>
                                          <p className="text-brand-white text-xs font-mono">{item.path}</p>
                                          <p className="text-[10px] text-brand-gray mt-1">Page View {item.duration_seconds ? `(${item.duration_seconds}s)` : ''}</p>
                                        </div>
                                        <span className="text-[10px] text-brand-gray whitespace-nowrap flex items-center gap-1"><Clock className="w-3 h-3" /> {formatTimeForDisplay(item.entered_at)}</span>
                                      </div>
                                    ) : (
                                      // It's an Event
                                      <div className="flex items-start justify-between">
                                        <div>
                                          <p className="text-brand-orange text-xs flex items-center gap-1"><MousePointerClick className="w-3 h-3" /> {item.event_name}</p>
                                          {item.event_metadata && Object.keys(item.event_metadata).length > 0 && (
                                            <p className="text-[10px] text-brand-gray mt-1 font-mono break-all bg-brand-black-pure p-1 rounded">
                                              {JSON.stringify(item.event_metadata)}
                                            </p>
                                          )}
                                        </div>
                                        <span className="text-[10px] text-brand-gray whitespace-nowrap flex items-center gap-1"><Clock className="w-3 h-3" /> {formatTimeForDisplay(item.created_at)}</span>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              ))}
                           </div>
                         </div>
                       );
                     })}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="text-brand-gray text-center py-20">No data found.</div>
          )}
        </div>
      </div>
    </>
  );
}
