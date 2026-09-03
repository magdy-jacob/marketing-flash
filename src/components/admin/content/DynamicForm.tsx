import React from "react";
import { Input, Button } from "@/components/admin/ui";
import { Trash, Plus } from "lucide-react";

interface DynamicFormProps {
  data: any;
  onChange: (newData: any) => void;
  dir?: "rtl" | "ltr";
}

export function DynamicForm({ data, onChange, dir = "rtl" }: DynamicFormProps) {
  // If data is somehow primitive at root (shouldn't happen for valid JSON root, but possible for recursion)
  if (typeof data !== "object" || data === null) {
    return <DynamicField name="" value={data} onChange={onChange} dir={dir} />;
  }

  // If root is an Array
  if (Array.isArray(data)) {
    return (
      <DynamicArrayField 
        name="Items" 
        items={data} 
        onChange={onChange} 
        dir={dir} 
      />
    );
  }

  // Root is an Object
  return (
    <div className="space-y-4">
      {Object.entries(data).map(([key, value]) => (
        <DynamicField 
          key={key}
          name={key}
          value={value}
          onChange={(newVal) => onChange({ ...data, [key]: newVal })}
          dir={dir}
        />
      ))}
    </div>
  );
}

interface DynamicFieldProps {
  name: string;
  value: any;
  onChange: (val: any) => void;
  dir: "rtl" | "ltr";
}

function DynamicField({ name, value, onChange, dir }: DynamicFieldProps) {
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
            className="w-full rounded-lg border border-brand-gray/30 bg-brand-black-section px-3 py-2 text-sm text-brand-white placeholder:text-brand-gray/50 focus-visible:outline-none focus-visible:border-brand-orange focus-visible:ring-1 focus-visible:ring-brand-orange min-h-[100px] resize-y"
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
      />
    );
  }

  if (typeof value === "object" && value !== null) {
    return (
      <div className="space-y-3 p-4 border border-brand-gray/10 rounded-lg bg-brand-black-pure/20 mt-2">
        {name && <label className="text-xs font-bold text-brand-orange uppercase tracking-wider block mb-2">{label}</label>}
        <div className="pl-2 border-l border-brand-gray/10">
          <DynamicForm data={value} onChange={onChange} dir={dir} />
        </div>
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
}

function DynamicArrayField({ name, items, onChange, dir }: DynamicArrayFieldProps) {
  
  const handleAdd = () => {
    // Try to infer default item from the first item
    let newItem: any = "";
    if (items.length > 0) {
      const template = items[0];
      if (typeof template === "object" && template !== null) {
        // Deep copy the object and clear string values
        newItem = JSON.parse(JSON.stringify(template));
        clearObjectStrings(newItem);
      } else if (typeof template === "number") {
        newItem = 0;
      }
    } else {
      newItem = {}; // fallback if array is empty
    }
    onChange([...items, newItem]);
  };

  const handleItemChange = (idx: number, newVal: any) => {
    const newItems = [...items];
    newItems[idx] = newVal;
    onChange(newItems);
  };

  const handleRemove = (idx: number) => {
    const newItems = items.filter((_, i) => i !== idx);
    onChange(newItems);
  };

  return (
    <div className="space-y-3 p-4 border border-brand-gray/20 rounded-lg bg-brand-black-section mt-4">
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm font-bold text-brand-white capitalize">{name}</label>
        <Button 
          type="button" 
          variant="outline" 
          size="sm" 
          className="h-8 gap-1 text-xs border-brand-gray/20"
          onClick={handleAdd}
        >
          <Plus className="w-3 h-3" /> Add {name}
        </Button>
      </div>
      
      <div className="space-y-4">
        {items.map((item, idx) => (
          <div key={idx} className="flex gap-4 items-start p-4 bg-brand-black-pure/50 border border-brand-gray/10 rounded-md relative group">
            <div className="absolute -left-3 -top-3 w-6 h-6 rounded-full bg-brand-gray/20 flex items-center justify-center text-xs font-bold text-brand-gray">
              {idx + 1}
            </div>
            
            <div className="flex-1 w-full overflow-hidden">
              <DynamicForm 
                data={item} 
                onChange={(newVal) => handleItemChange(idx, newVal)} 
                dir={dir} 
              />
            </div>
            
            <Button 
              type="button" 
              variant="ghost" 
              size="icon" 
              className="text-red-400/50 hover:text-red-400 hover:bg-red-400/10 flex-shrink-0"
              onClick={() => handleRemove(idx)}
            >
              <Trash className="w-4 h-4" />
            </Button>
          </div>
        ))}
        {items.length === 0 && <p className="text-sm text-brand-gray/50 italic">No items yet.</p>}
      </div>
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
