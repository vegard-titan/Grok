"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { GoogleAnalytics, sendGAEvent } from "@next/third-parties/google";
import { getGaMeasurementId, isAdminPath } from "@/lib/analytics";

function trackGaEvent(
  name: string,
  params?: Record<string, string | number | boolean>,
) {
  if (typeof window === "undefined") return;
  if (isAdminPath(window.location.pathname)) return;
  sendGAEvent("event", name, params ?? {});
}

export function trackGenerateLead(sourcePage: string) {
  trackGaEvent("generate_lead", { source_page: sourcePage });
}

export function SiteAnalytics() {
  const pathname = usePathname();
  const enabled = !isAdminPath(pathname);

  useEffect(() => {
    if (!enabled) return;

    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a[href^='tel:']");
      if (!(link instanceof HTMLAnchorElement)) return;

      trackGaEvent("phone_call_click", {
        link_url: link.getAttribute("href") ?? "",
        page_path: window.location.pathname,
      });
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [enabled]);

  if (!enabled) return null;

  return <GoogleAnalytics gaId={getGaMeasurementId()} />;
}
