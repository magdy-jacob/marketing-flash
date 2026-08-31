/**
 * Centralized Analytics Tracking Architecture
 * Routes business events to Meta Pixel and internal systems.
 */

// Debug flag for development
const DEBUG_ANALYTICS = process.env.NODE_ENV === "development";

type Destination = "meta" | "internal" | "both";

export interface UtmParameters {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  fbclid?: string;
}

// Store event IDs to prevent duplicate Lead / Form fires across re-renders
const firedEvents = new Set<string>();

/**
 * Capture UTMs from URL and store them in sessionStorage for attribution.
 */
export const captureUtms = () => {
  if (typeof window === "undefined") return;

  try {
    const urlParams = new URLSearchParams(window.location.search);
    const utms: UtmParameters = {
      utm_source: urlParams.get("utm_source") || undefined,
      utm_medium: urlParams.get("utm_medium") || undefined,
      utm_campaign: urlParams.get("utm_campaign") || undefined,
      utm_term: urlParams.get("utm_term") || undefined,
      utm_content: urlParams.get("utm_content") || undefined,
      fbclid: urlParams.get("fbclid") || undefined,
    };

    // If we have UTMs, store them as last-touch
    const hasUtms = Object.values(utms).some(Boolean);
    if (hasUtms) {
      sessionStorage.setItem("mf_last_touch_utms", JSON.stringify(utms));
      
      // If no first-touch exists, this is also first-touch
      if (!sessionStorage.getItem("mf_first_touch_utms")) {
        sessionStorage.setItem("mf_first_touch_utms", JSON.stringify(utms));
      }
    }

    // Store first landing page
    if (!sessionStorage.getItem("mf_first_landing_page")) {
      sessionStorage.setItem("mf_first_landing_page", window.location.pathname);
    }
  } catch (e) {
    console.error("Failed to capture UTMs", e);
  }
};

export const getUtms = (): { firstTouch: UtmParameters | null, lastTouch: UtmParameters | null } => {
  if (typeof window === "undefined") return { firstTouch: null, lastTouch: null };
  try {
    const firstTouch = sessionStorage.getItem("mf_first_touch_utms");
    const lastTouch = sessionStorage.getItem("mf_last_touch_utms");
    return {
      firstTouch: firstTouch ? JSON.parse(firstTouch) : null,
      lastTouch: lastTouch ? JSON.parse(lastTouch) : null,
    };
  } catch {
    return { firstTouch: null, lastTouch: null };
  }
};

/**
 * Unified event router
 */
const trackEvent = (
  eventName: string,
  payload: any,
  destination: Destination = "both",
  eventId?: string
) => {
  if (typeof window === "undefined") return;

  // Deduplication
  const dedupeKey = eventId ? `${eventName}_${eventId}` : null;
  if (dedupeKey) {
    if (firedEvents.has(dedupeKey)) {
      if (DEBUG_ANALYTICS) console.log(`[Analytics] Skipped duplicate event: ${eventName} (${eventId})`);
      return;
    }
    firedEvents.add(dedupeKey);
  }

  // 1. Meta Pixel
  if ((destination === "meta" || destination === "both") && typeof window.fbq === "function") {
    // Determine if it's a standard event or custom
    const standardEvents = ["PageView", "ViewContent", "Contact", "Lead"];
    const action = standardEvents.includes(eventName) ? "track" : "trackCustom";
    
    // We omit PII / bloated data for Meta
    const { pii, ...safeMetaPayload } = payload || {};
    
    window.fbq(action, eventName, safeMetaPayload);
    if (DEBUG_ANALYTICS) console.log(`[Meta Pixel] ${action}: ${eventName}`, safeMetaPayload);
  }

  // 2. Internal Analytics (e.g. Vercel custom events or just console logging for now)
  if (destination === "internal" || destination === "both") {
    // If you add a future CRM or tracking tool (like Vercel Web Analytics custom events, Amplitude, etc.),
    // it goes here.
    // For Vercel Web Analytics, custom events are supported via track().
    // We would do: import { track } from '@vercel/analytics'; track(eventName, payload);
    
    if (DEBUG_ANALYTICS) console.log(`[Internal Analytics] Event: ${eventName}`, payload);
  }
};

/**
 * Specific Business Tracking Helpers
 */

export const trackPageView = (url: string, language?: string) => {
  trackEvent("PageView", { url, language }, "both");
};

export const trackViewContent = (project: { slug: string; title: string; industry: string }, language: string) => {
  trackEvent("ViewContent", {
    content_name: project.title,
    content_type: "case_study",
    content_ids: [project.slug],
    industry: project.industry,
    language
  }, "both", project.slug);
};

export const trackContact = (contactMethod: "whatsapp" | "phone" | "email", location: string, language: string) => {
  trackEvent("Contact", {
    contact_method: contactMethod,
    location,
    language
  }, "both");
};

export const trackWhatsAppClick = (location: string, language: string) => {
  // Fire internal specific event, and standard Meta Contact event
  trackEvent("WhatsAppClick", { location, language }, "internal");
  trackContact("whatsapp", location, language);
};

export const trackServiceView = (serviceName: string, language: string) => {
  trackEvent("ServiceView", { service_name: serviceName, language }, "internal");
};

export const trackFormStart = (language: string) => {
  trackEvent("FormStart", { language }, "internal", "form_start_once");
};

export const trackFormStep = (stepNumber: number, stepName: string, language: string) => {
  trackEvent("FormStep", { step_number: stepNumber, step_name: stepName, language }, "internal", `form_step_${stepNumber}`);
};

export const trackFormAbandon = (lastStep: number, language: string) => {
  trackEvent("FormAbandon", { last_step: lastStep, language }, "internal");
};

export const trackLead = (eventMetadata: any, language: string) => {
  const { firstTouch, lastTouch } = getUtms();
  const firstLandingPage = typeof window !== "undefined" ? sessionStorage.getItem("mf_first_landing_page") : null;
  const eventId = `lead_${Date.now()}`; // Or a UUID if we had a library

  trackEvent("Lead", {
    language,
    event_id: eventId, // Critical for future Conversions API
    first_landing_page: firstLandingPage,
    // Add safe metadata, avoid PII in Meta payload
    ...eventMetadata,
    
    // Internal PII payload (stripped before Meta)
    // pii: { ... }
  }, "both", "lead_submission"); // The "lead_submission" dedupe key prevents double-firing in one session
};
