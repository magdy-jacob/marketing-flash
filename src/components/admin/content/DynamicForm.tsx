import React, { useState } from "react";
import { Input, Button } from "@/components/admin/ui";
import { Trash, Plus, Pencil, Copy, GripVertical } from "lucide-react";
import { AdminDrawer } from "../ui/AdminDrawer";

interface DynamicFormProps {
  data: any;
  onChange: (newData: any) => void;
  dir?: "rtl" | "ltr";
  breadcrumbs?: string[];
}

export function DynamicForm({ data, onChange, dir = "rtl", breadcrumbs = [] }: DynamicFormProps) {
  if (typeof data !== "object" || data === null) {
    return <DynamicField name="" value={data} onChange={onChange} dir={dir} breadcrumbs={breadcrumbs} />;
  }

  if (Array.isArray(data)) {
    return (
      <DynamicArrayField 
        name="Items" 
        items={data} 
        onChange={onChange} 
        dir={dir} 
        breadcrumbs={breadcrumbs}
      />
    );
  }

  // Separate fields into primitives (Basic Info) and collections (Arrays)
  const primitives: [string, any][] = [];
  const collections: [string, any][] = [];
  const objects: [string, any][] = [];

  Object.entries(data).forEach(([key, value]) => {
    if (Array.isArray(value)) collections.push([key, value]);
    else if (typeof value === "object" && value !== null) objects.push([key, value]);
    else primitives.push([key, value]);
  });

  return (
    <div className="space-y-8">
      {primitives.length > 0 && (
        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-brand-orange uppercase tracking-widest border-b border-brand-gray/10 pb-2">
            Basic Information
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {primitives.map(([key, value]) => (
              <div key={key} className={typeof value === "string" && (value.length > 50 || value.includes("\n")) ? "md:col-span-2" : ""}>
                <DynamicField 
                  name={key}
                  value={value}
                  onChange={(newVal) => onChange({ ...data, [key]: newVal })}
                  dir={dir}
                  breadcrumbs={breadcrumbs}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {objects.length > 0 && (
        <div className="space-y-4">
          {objects.map(([key, value]) => (
            <div key={key}>
              <DynamicField 
                name={key}
                value={value}
                onChange={(newVal) => onChange({ ...data, [key]: newVal })}
                dir={dir}
                breadcrumbs={breadcrumbs}
              />
            </div>
          ))}
        </div>
      )}

      {collections.length > 0 && (
        <div className="space-y-6">
          <h4 className="text-sm font-semibold text-brand-orange uppercase tracking-widest border-b border-brand-gray/10 pb-2">
            Collections & Media
          </h4>
          <div className="space-y-4">
            {collections.map(([key, value]) => (
              <DynamicField 
                key={key}
                name={key}
                value={value}
                onChange={(newVal) => onChange({ ...data, [key]: newVal })}
                dir={dir}
                breadcrumbs={breadcrumbs}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

interface DynamicFieldProps {
  name: string;
  value: any;
  onChange: (val: any) => void;
  dir: "rtl" | "ltr";
  breadcrumbs: string[];
}

function DynamicField({ name, value, onChange, dir, breadcrumbs }: DynamicFieldProps) {
  const label = name
    .replace(/([A-Z])/g, ' $1') // insert a space before all caps
    .replace(/^./, (str) => str.toUpperCase()); // uppercase the first character

  if (typeof value === "string") {
    // If it's a long string or has newlines, use a textarea, else input
    if (value.length > 80 || value.includes('\n')) {
      return (
        <div className="space-y-2">
          {name && <label className="text-xs font-semibold text-brand-gray uppercase tracking-wider">{label}</label>}
          <textarea
            className="w-full rounded-lg border border-brand-gray/30 bg-brand-black-pure/50 px-3 py-2 text-sm text-brand-white placeholder:text-brand-gray/50 focus-visible:outline-none focus-visible:border-brand-orange focus-visible:ring-1 focus-visible:ring-brand-orange min-h-[100px] resize-y"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            dir={dir}
          />
        </div>
      );
    }
    return (
      <div className="space-y-2">
        {name && <label className="text-xs font-semibold text-brand-gray uppercase tracking-wider">{label}</label>}
        <Input 
          className="bg-brand-black-pure/50"
          value={value} 
          onChange={(e) => onChange(e.target.value)} 
          dir={name.toLowerCase().includes("link") || name.toLowerCase().includes("id") ? "ltr" : dir} 
        />
      </div>
    );
  }

  if (typeof value === "number") {
    return (
      <div className="space-y-2">
        {name && <label className="text-xs font-semibold text-brand-gray uppercase tracking-wider">{label}</label>}
        <Input 
          className="bg-brand-black-pure/50"
          type="number"
          value={value} 
          onChange={(e) => onChange(Number(e.target.value))} 
          dir="ltr"
        />
      </div>
    );
  }

  if (typeof value === "boolean") {
    return (
      <div className="flex items-center gap-2 py-2">
        <input 
          type="checkbox"
          checked={value}
          onChange={(e) => onChange(e.target.checked)}
          className="w-4 h-4 rounded border-brand-gray/30 bg-brand-black-section text-brand-orange focus:ring-brand-orange"
        />
        {name && <label className="text-sm font-semibold text-brand-white">{label}</label>}
      </div>
    );
  }

  if (Array.isArray(value)) {
    return (
      <DynamicArrayField 
        name={label}
        items={value}
        onChange={onChange}
        dir={dir}
        breadcrumbs={[...breadcrumbs, label]}
      />
    );
  }

  if (typeof value === "object" && value !== null) {
    return (
      <div className="space-y-3 p-5 border border-brand-gray/20 rounded-xl bg-brand-black-pure/30">
        {name && <label className="text-xs font-bold text-brand-white uppercase tracking-wider block mb-2">{label}</label>}
        <DynamicForm data={value} onChange={onChange} dir={dir} breadcrumbs={[...breadcrumbs, label]} />
      </div>
    );
  }

  return null;
}

interface DynamicArrayFieldProps {
  name: string;
  items: any[];
  onChange: (items: any[]) => void;
  dir: "rtl" | "ltr";
  breadcrumbs: string[];
}

function DynamicArrayField({ name, items, onChange, dir, breadcrumbs }: DynamicArrayFieldProps) {
  const [activeItemIndex, setActiveItemIndex] = useState<number | null>(null);

  const handleAdd = () => {
    let newItem: any = "";
    if (items.length > 0) {
      const template = items[items.length - 1]; // copy last item
      if (typeof template === "object" && template !== null) {
        newItem = JSON.parse(JSON.stringify(template));
        clearObjectStrings(newItem); // keep structure but clear values
      } else if (typeof template === "number") {
        newItem = 0;
      }
    } else {
      newItem = {}; 
    }
    const newItems = [...items, newItem];
    onChange(newItems);
    setActiveItemIndex(newItems.length - 1); // open newly added item
  };

  const handleDuplicate = (idx: number) => {
    const template = items[idx];
    const newItem = JSON.parse(JSON.stringify(template));
    
    // Add "Copy" to title/name if it exists so user knows it's a copy
    if (newItem.title) newItem.title += " (Copy)";
    else if (newItem.name) newItem.name += " (Copy)";

    const newItems = [...items];
    newItems.splice(idx + 1, 0, newItem);
    onChange(newItems);
  };

  const handleItemChange = (idx: number, newVal: any) => {
    const newItems = [...items];
    newItems[idx] = newVal;
    onChange(newItems);
  };

  const handleRemove = (idx: number) => {
    if (confirm("Are you sure you want to delete this item? This action cannot be undone.")) {
      const newItems = items.filter((_, i) => i !== idx);
      onChange(newItems);
      if (activeItemIndex === idx) setActiveItemIndex(null);
    }
  };

  const moveUp = (idx: number) => {
    if (idx === 0) return;
    const newItems = [...items];
    const temp = newItems[idx];
    newItems[idx] = newItems[idx - 1];
    newItems[idx - 1] = temp;
    onChange(newItems);
  };

  const moveDown = (idx: number) => {
    if (idx === items.length - 1) return;
    const newItems = [...items];
    const temp = newItems[idx];
    newItems[idx] = newItems[idx + 1];
    newItems[idx + 1] = temp;
    onChange(newItems);
  };

  return (
    <div className="space-y-3 p-5 border border-brand-gray/10 rounded-xl bg-brand-black-pure/50">
      <div className="flex items-center justify-between mb-4">
        <label className="text-sm font-bold text-brand-white capitalize">{name}</label>
        <Button 
          type="button" 
          variant="outline" 
          size="sm" 
          className="h-8 gap-1 text-xs border-brand-gray/20 hover:text-brand-orange hover:border-brand-orange/50"
          onClick={handleAdd}
        >
          <Plus className="w-3 h-3" /> Add {name.replace(/s$/, '')} {/* crude singularize */}
        </Button>
      </div>
      
      <div className="space-y-3">
        {items.map((item, idx) => {
          // Try to find a display label
          const itemLabel = typeof item === "string" ? item : (item?.title || item?.name || item?.heading || item?.label || `${name.replace(/s$/, '')} ${idx + 1}`);
          
          return (
            <div key={idx} className="flex gap-3 items-center p-3 bg-brand-black-section border border-brand-gray/10 rounded-lg group hover:border-brand-gray/30 transition-colors">
              <div className="flex flex-col gap-1 opacity-20 group-hover:opacity-100 transition-opacity">
                <button onClick={() => moveUp(idx)} disabled={idx===0} className="hover:text-brand-white disabled:opacity-0">▲</button>
                <button onClick={() => moveDown(idx)} disabled={idx===items.length-1} className="hover:text-brand-white disabled:opacity-0">▼</button>
              </div>
              
              <div 
                className="flex-1 font-medium text-sm text-brand-white cursor-pointer py-2 truncate"
                onClick={() => setActiveItemIndex(idx)}
              >
                {itemLabel}
              </div>
              
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button 
                  type="button" 
                  variant="ghost" 
                  size="icon" 
                  className="h-8 w-8 text-brand-gray hover:text-brand-white hover:bg-brand-white/10"
                  onClick={() => handleDuplicate(idx)}
                  title="Duplicate"
                >
                  <Copy className="w-4 h-4" />
                </Button>
                <Button 
                  type="button" 
                  variant="ghost" 
                  size="icon" 
                  className="h-8 w-8 text-brand-gray hover:text-brand-orange hover:bg-brand-orange/10"
                  onClick={() => setActiveItemIndex(idx)}
                  title="Edit"
                >
                  <Pencil className="w-4 h-4" />
                </Button>
                <Button 
                  type="button" 
                  variant="ghost" 
                  size="icon" 
                  className="h-8 w-8 text-red-400/70 hover:text-red-400 hover:bg-red-400/10"
                  onClick={() => handleRemove(idx)}
                  title="Delete"
                >
                  <Trash className="w-4 h-4" />
                </Button>
              </div>
            </div>
          );
        })}
        {items.length === 0 && (
          <div className="p-8 text-center border border-dashed border-brand-gray/20 rounded-lg">
            <p className="text-sm text-brand-gray/50 mb-4">No items added yet.</p>
            <Button type="button" variant="outline" size="sm" onClick={handleAdd}>
              <Plus className="w-3 h-3 mr-2" /> Add First Item
            </Button>
          </div>
        )}
      </div>

      {activeItemIndex !== null && (
        <AdminDrawer
          isOpen={true}
          onClose={() => setActiveItemIndex(null)}
          title={`Edit ${name.replace(/s$/, '')}`}
          subtitle={`Modifying item #${activeItemIndex + 1}`}
          breadcrumbs={breadcrumbs}
        >
          <DynamicForm 
            data={items[activeItemIndex]}
            onChange={(newVal) => handleItemChange(activeItemIndex, newVal)}
            dir={dir}
            breadcrumbs={breadcrumbs}
          />
        </AdminDrawer>
      )}
    </div>
  );
}

// Helper to clear strings from cloned object
function clearObjectStrings(obj: any) {
  for (const key in obj) {
    if (typeof obj[key] === "string") obj[key] = "";
    else if (typeof obj[key] === "number") obj[key] = 0;
    else if (typeof obj[key] === "boolean") obj[key] = false;
    else if (Array.isArray(obj[key])) obj[key] = [];
    else if (typeof obj[key] === "object" && obj[key] !== null) clearObjectStrings(obj[key]);
  }
}
