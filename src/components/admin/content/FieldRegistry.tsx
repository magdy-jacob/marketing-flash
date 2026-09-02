import React from "react";
import { Input } from "@/components/admin/ui";
import { Trash } from "lucide-react";
import { Button } from "@/components/admin/ui";

interface FieldRegistryProps {
  sectionType: string;
  content: any;
  onChange: (newContent: any) => void;
  locale: "ar" | "en";
}

// Field Helpers
const TextField = ({ label, value, onChange, dir }: any) => (
  <div className="space-y-2">
    <label className="text-xs font-semibold text-brand-gray uppercase tracking-wider">{label}</label>
    <Input value={value || ""} onChange={(e) => onChange(e.target.value)} dir={dir} />
  </div>
);

const TextAreaField = ({ label, value, onChange, dir }: any) => (
  <div className="space-y-2">
    <label className="text-xs font-semibold text-brand-gray uppercase tracking-wider">{label}</label>
    <textarea 
      className="w-full rounded-lg border border-brand-gray/30 bg-brand-black-section px-3 py-2 text-sm text-brand-white placeholder:text-brand-gray/50 focus-visible:outline-none focus-visible:border-brand-orange focus-visible:ring-1 focus-visible:ring-brand-orange min-h-[120px] resize-y"
      value={value || ""}
      onChange={(e) => onChange(e.target.value)}
      dir={dir}
    />
  </div>
);

const RepeaterField = ({ label, items, defaultItem, renderItem, onChange }: any) => {
  const currentItems = Array.isArray(items) ? items : [];
  return (
    <div className="space-y-2 p-4 border border-brand-gray/10 rounded-lg bg-brand-black-pure/30">
      <div className="flex items-center justify-between mb-4">
        <label className="text-xs font-semibold text-brand-gray uppercase tracking-wider">{label}</label>
        <Button 
          type="button" 
          variant="outline" 
          size="sm" 
          onClick={() => onChange([...currentItems, defaultItem])}
        >
          + Add Item
        </Button>
      </div>
      <div className="space-y-4">
        {currentItems.map((item: any, idx: number) => (
          <div key={idx} className="flex gap-4 items-start p-4 bg-brand-black-section border border-brand-gray/20 rounded-md">
            <div className="flex-1 space-y-4">
              {renderItem(item, (updatedItem: any) => {
                const newItems = [...currentItems];
                newItems[idx] = updatedItem;
                onChange(newItems);
              }, idx)}
            </div>
            <Button 
              type="button" 
              variant="ghost" 
              size="icon" 
              className="text-red-400 hover:text-red-300 flex-shrink-0"
              onClick={() => {
                const newItems = currentItems.filter((_, i) => i !== idx);
                onChange(newItems);
              }}
            >
              <Trash className="w-4 h-4" />
            </Button>
          </div>
        ))}
        {currentItems.length === 0 && <p className="text-sm text-brand-gray/50 italic">No items yet.</p>}
      </div>
    </div>
  );
};

export function FieldRegistry({ sectionType, content, onChange, locale }: FieldRegistryProps) {
  const dir = locale === "ar" ? "rtl" : "ltr";
  const c = content || {};

  const update = (key: string, value: any) => {
    onChange({ ...c, [key]: value });
  };

  switch (sectionType) {
    case "hero":
      return (
        <div className="space-y-4">
          <TextField label="Tag" value={c.tag} onChange={(v: string) => update("tag", v)} dir={dir} />
          <TextField label="Title Top" value={c.titleTop} onChange={(v: string) => update("titleTop", v)} dir={dir} />
          <TextField label="Title Bottom" value={c.titleBottom} onChange={(v: string) => update("titleBottom", v)} dir={dir} />
          <TextAreaField label="Description" value={c.description} onChange={(v: string) => update("description", v)} dir={dir} />
          <div className="grid grid-cols-2 gap-4">
            <TextField label="CTA Text" value={c.cta?.text || c.cta?.buttonText} onChange={(v: string) => update("cta", { ...c.cta, text: v, buttonText: v })} dir={dir} />
            <TextField label="CTA Link" value={c.cta?.link || c.cta?.buttonLink} onChange={(v: string) => update("cta", { ...c.cta, link: v, buttonLink: v })} dir="ltr" />
          </div>
          <RepeaterField 
            label="Stats" 
            items={c.stats} 
            defaultItem={{ value: "", label: "" }}
            onChange={(v: any) => update("stats", v)}
            renderItem={(item: any, onItemChange: any) => (
              <div className="flex gap-4">
                <Input placeholder="Value (e.g. 50+)" value={item.value} onChange={e => onItemChange({...item, value: e.target.value})} dir="ltr" />
                <Input placeholder="Label" value={item.label} onChange={e => onItemChange({...item, label: e.target.value})} dir={dir} />
              </div>
            )}
          />
        </div>
      );
    case "text":
      return (
        <div className="space-y-4">
          <TextField label="Subtext" value={c.subtext} onChange={(v: string) => update("subtext", v)} dir={dir} />
          <TextField label="Title Line 1" value={c.titleLine1} onChange={(v: string) => update("titleLine1", v)} dir={dir} />
          <TextField label="Title Line 2" value={c.titleLine2} onChange={(v: string) => update("titleLine2", v)} dir={dir} />
          <div className="grid grid-cols-2 gap-4">
            <TextField label="CTA Text" value={c.cta?.text || c.cta?.buttonText} onChange={(v: string) => update("cta", { ...c.cta, text: v, buttonText: v })} dir={dir} />
            <TextField label="CTA Link" value={c.cta?.link || c.cta?.buttonLink} onChange={(v: string) => update("cta", { ...c.cta, link: v, buttonLink: v })} dir="ltr" />
          </div>
        </div>
      );
    case "statement":
      return (
        <div className="space-y-4">
          <TextField label="Label" value={c.label} onChange={(v: string) => update("label", v)} dir={dir} />
          <TextField label="Line White" value={c.lineWhite} onChange={(v: string) => update("lineWhite", v)} dir={dir} />
          <TextField label="Line Orange" value={c.lineOrange} onChange={(v: string) => update("lineOrange", v)} dir={dir} />
        </div>
      );
    case "process":
      return (
        <div className="space-y-4">
          <TextField label="Title" value={c.title} onChange={(v: string) => update("title", v)} dir={dir} />
          <TextField label="Subtitle" value={c.subtitle} onChange={(v: string) => update("subtitle", v)} dir={dir} />
          <RepeaterField 
            label="Stages" 
            items={c.stages} 
            defaultItem={{ title: "", description: "" }}
            onChange={(v: any) => update("stages", v)}
            renderItem={(item: any, onItemChange: any) => (
              <div className="space-y-4 w-full">
                <TextField label="Stage Title" value={item.title} onChange={(v: string) => onItemChange({...item, title: v})} dir={dir} />
                <TextAreaField label="Stage Description" value={item.description} onChange={(v: string) => onItemChange({...item, description: v})} dir={dir} />
              </div>
            )}
          />
        </div>
      );
    case "services":
      return (
        <div className="space-y-4">
          <TextField label="Headline Top" value={c.headlineTop} onChange={(v: string) => update("headlineTop", v)} dir={dir} />
          <TextField label="Headline Bottom" value={c.headlineBottom} onChange={(v: string) => update("headlineBottom", v)} dir={dir} />
          <TextAreaField label="Description" value={c.description} onChange={(v: string) => update("description", v)} dir={dir} />
          <RepeaterField 
            label="Service IDs (Relational References)" 
            items={c.service_ids || []} 
            defaultItem={""}
            onChange={(v: any) => update("service_ids", v)}
            renderItem={(item: any, onItemChange: any, idx: number) => (
              <div className="w-full">
                <TextField label={`Service ID ${idx + 1}`} value={typeof item === "string" ? item : item.id || ""} onChange={(v: string) => onItemChange(v)} dir="ltr" />
              </div>
            )}
          />
        </div>
      );
    case "projects":
      return (
        <div className="space-y-4">
          <TextField label="Headline" value={c.headline} onChange={(v: string) => update("headline", v)} dir={dir} />
          <RepeaterField 
            label="Project IDs (Relational References)" 
            items={c.project_ids || []} 
            defaultItem={""}
            onChange={(v: any) => update("project_ids", v)}
            renderItem={(item: any, onItemChange: any, idx: number) => (
              <div className="w-full">
                <TextField label={`Project ID ${idx + 1}`} value={typeof item === "string" ? item : item.slug || ""} onChange={(v: string) => onItemChange(v)} dir="ltr" />
              </div>
            )}
          />
        </div>
      );
    case "team":
      return (
        <div className="space-y-4">
          <TextField label="Headline Sub" value={c.headlineSub} onChange={(v: string) => update("headlineSub", v)} dir={dir} />
          <TextField label="Headline Main" value={c.headlineMain} onChange={(v: string) => update("headlineMain", v)} dir={dir} />
          <RepeaterField 
            label="Team Member IDs (Relational References)" 
            items={c.team_member_ids || []} 
            defaultItem={""}
            onChange={(v: any) => update("team_member_ids", v)}
            renderItem={(item: any, onItemChange: any, idx: number) => (
              <div className="w-full">
                <TextField label={`Team Member ID ${idx + 1}`} value={typeof item === "string" ? item : item.id || ""} onChange={(v: string) => onItemChange(v)} dir="ltr" />
              </div>
            )}
          />
        </div>
      );
    case "stats":
      return (
        <div className="space-y-4">
          <TextField label="Heading" value={c.heading} onChange={(v: string) => update("heading", v)} dir={dir} />
          <RepeaterField 
            label="Metrics" 
            items={c.metrics} 
            defaultItem={{ value: "", label: "" }}
            onChange={(v: any) => update("metrics", v)}
            renderItem={(item: any, onItemChange: any) => (
              <div className="flex gap-4">
                <Input placeholder="Value (e.g. 50+)" value={item.value} onChange={e => onItemChange({...item, value: e.target.value})} dir="ltr" />
                <Input placeholder="Label" value={item.label} onChange={e => onItemChange({...item, label: e.target.value})} dir={dir} />
              </div>
            )}
          />
        </div>
      );
    case "cta":
      return (
        <div className="space-y-4">
          <TextField label="Headline Line 1" value={c.headlineLine1} onChange={(v: string) => update("headlineLine1", v)} dir={dir} />
          <TextField label="Headline Line 2" value={c.headlineLine2} onChange={(v: string) => update("headlineLine2", v)} dir={dir} />
          <div className="grid grid-cols-2 gap-4">
            <TextField label="Button Text" value={c.buttonText} onChange={(v: string) => update("buttonText", v)} dir={dir} />
            <TextField label="Button Link" value={c.buttonLink} onChange={(v: string) => update("buttonLink", v)} dir="ltr" />
          </div>
        </div>
      );
    case "faq":
      return (
        <div className="space-y-4">
          <TextField label="Chapter Label" value={c.chapterLabel} onChange={(v: string) => update("chapterLabel", v)} dir={dir} />
          <TextField label="Title" value={c.title} onChange={(v: string) => update("title", v)} dir={dir} />
          <RepeaterField 
            label="FAQ IDs (Relational References)" 
            items={c.faq_ids || []} 
            defaultItem={""}
            onChange={(v: any) => update("faq_ids", v)}
            renderItem={(item: any, onItemChange: any, idx: number) => (
              <div className="w-full">
                <TextField label={`FAQ ID ${idx + 1}`} value={typeof item === "string" ? item : item.id || ""} onChange={(v: string) => onItemChange(v)} dir="ltr" />
              </div>
            )}
          />
        </div>
      );
    case "contact":
    case "contact_info":
      return (
        <div className="space-y-4">
          <div className="bg-brand-orange/10 p-4 border border-brand-orange/20 text-brand-orange rounded-md text-sm">
            Contact section includes complex structured steps or details. Due to size, they are editable as raw JSON for now. 
            (Ideally we would map out step1-6, success, validation strings).
          </div>
          <TextAreaField 
            label="Raw JSON (Contact Configuration)" 
            value={typeof c === 'string' ? c : JSON.stringify(c, null, 2)} 
            onChange={(v: string) => {
              try { update("", JSON.parse(v)); } catch (e) { /* ignore until valid */ }
            }} 
            dir="ltr" 
          />
        </div>
      );
    default:
      return (
        <div className="space-y-4 p-4 border border-red-500/50 bg-red-500/10 rounded-md">
          <p className="text-red-400 font-medium">Unsupported section type: {sectionType}</p>
          <TextAreaField 
            label="Raw JSON Editor Fallback" 
            value={JSON.stringify(c, null, 2)} 
            onChange={(v: string) => {
              try {
                const parsed = JSON.parse(v);
                onChange(parsed);
              } catch (e) {
                // Invalid JSON
              }
            }} 
            dir="ltr" 
          />
        </div>
      );
  }
}
