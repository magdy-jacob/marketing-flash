"use client";

import { useEffect, Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Script from "next/script";

declare global {
  interface Window {
    fbq: any;
    _fbq: any;
  }
}

const FB_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

import { trackPageView, captureUtms } from "@/lib/analytics";

let lastTrackedUrl = "";
let utmsCaptured = false;

function MetaPixelInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (typeof window !== "undefined" && !utmsCaptured) {
      captureUtms();
      utmsCaptured = true;
    }

    if (!FB_PIXEL_ID) return;

    const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : "");
    if (lastTrackedUrl === url) return;
    lastTrackedUrl = url;

    const language = pathname.startsWith("/ar") ? "ar" : "en";
    trackPageView(url, language);
  }, [pathname, searchParams]);

  return null;
}

export function MetaPixel() {
  if (!FB_PIXEL_ID) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("Meta Pixel ID is missing. Please set NEXT_PUBLIC_META_PIXEL_ID in your environment variables.");
    }
    return null;
  }

  return (
    <>
      <Script
        id="meta-pixel-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            if(!window.fbq){
              window.fbq=function(){window.fbq.callMethod?
              window.fbq.callMethod.apply(window.fbq,arguments):window.fbq.queue.push(arguments)};
              if(!window._fbq)window._fbq=window.fbq;
              window.fbq.push=window.fbq;
              window.fbq.loaded=!0;
              window.fbq.version='2.0';
              window.fbq.queue=[];
            }
            fbq('init', '${FB_PIXEL_ID}');
          `,
        }}
      />
      <Script
        src="https://connect.facebook.net/en_US/fbevents.js"
        strategy="afterInteractive"
      />
      <Suspense fallback={null}>
        <MetaPixelInner />
      </Suspense>
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src={`https://www.facebook.com/tr?id=${FB_PIXEL_ID}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
    </>
  );
}
