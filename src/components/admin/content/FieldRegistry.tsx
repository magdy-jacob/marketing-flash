import React, { useState } from "react";
import { DynamicForm } from "./DynamicForm";

interface FieldRegistryProps {
  sectionType: string;
  content: any;
  onChange: (newContent: any) => void;
  locale: "ar" | "en";
}

export function FieldRegistry({ content, onChange, locale }: FieldRegistryProps) {
  const dir = locale === "ar" ? "rtl" : "ltr";
  
  // A toggle for developers/admins to drop into raw JSON if they really want to
  const [showRaw, setShowRaw] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex justify-end mb-2">
        <button
          type="button"
          onClick={() => setShowRaw(!showRaw)}
          className="text-xs text-brand-gray hover:text-brand-orange underline"
        >
          {showRaw ? "Switch to Form Editor" : "Edit as Raw JSON (Advanced)"}
        </button>
      </div>

      {showRaw ? (
        <textarea
          className="w-full font-mono text-sm rounded-lg border border-brand-gray/30 bg-brand-black-section px-4 py-4 text-brand-white focus-visible:outline-none focus-visible:border-brand-orange focus-visible:ring-1 focus-visible:ring-brand-orange min-h-[400px] resize-y ltr"
          value={JSON.stringify(content, null, 2)}
          onChange={(e) => {
            try {
              onChange(JSON.parse(e.target.value));
            } catch (err) {
              // Ignore invalid JSON while typing
            }
          }}
          dir="ltr"
          spellCheck={false}
        />
      ) : (
        <DynamicForm data={content} onChange={onChange} dir={dir} />
      )}
    </div>
  );
}
