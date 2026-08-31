"use client";

import { useEffect, useRef } from "react";
import { trackViewContent } from "@/lib/analytics";

interface CaseStudyTrackerProps {
  project: {
    slug: string;
    title: string;
    industry: string;
  };
  lang: string;
}

export const CaseStudyTracker = ({ project, lang }: CaseStudyTrackerProps) => {
  const hasTracked = useRef(false);

  useEffect(() => {
    // Only track once per mount using a ref to prevent strict-mode double firing
    if (!hasTracked.current) {
      hasTracked.current = true;
      trackViewContent(project, lang);
    }
  }, [project, lang]);

  return null;
};
