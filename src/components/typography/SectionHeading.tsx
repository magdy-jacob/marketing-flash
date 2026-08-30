import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeading({ title, subtitle, className }: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 md:mb-20", className)}>
      {subtitle && (
        <span className="text-brand-orange font-bold text-sm tracking-widest uppercase mb-4 block">
          {subtitle}
        </span>
      )}
      <h2 className="text-4xl md:text-6xl font-extrabold text-brand-black leading-tight">
        {title}
      </h2>
    </div>
  );
}
