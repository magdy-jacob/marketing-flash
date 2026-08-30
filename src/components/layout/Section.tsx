import React, { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./Container";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  containerClassName?: string;
  noContainer?: boolean;
}

export const Section = forwardRef<HTMLElement, SectionProps>(
  ({ children, className, containerClassName, noContainer = false, ...props }, ref) => {
    return (
      <section ref={ref} className={cn("py-20 md:py-32", className)} {...props}>
        {noContainer ? (
          children
        ) : (
          <Container className={containerClassName}>{children}</Container>
        )}
      </section>
    );
  }
);

Section.displayName = "Section";
