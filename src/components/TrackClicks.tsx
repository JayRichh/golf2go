"use client";

import { track } from "@vercel/analytics";
import { useEffect } from "react";

/** Conversion events for phone, email and Book Now links anywhere on the page, via one delegated listener. */
export function TrackClicks() {
  useEffect(() => {
    // Remember how this visit started, once, for the "where this came from" lines of a booking email.
    try {
      if (!sessionStorage.getItem("g2g_origin")) {
        const params = new URLSearchParams(window.location.search);
        let foundVia = "Typed the address or used a bookmark";
        if (document.referrer) {
          const host = new URL(document.referrer).hostname.replace(/^www\./, "");
          if (host !== window.location.hostname.replace(/^www\./, "")) foundVia = host;
        }
        if (params.get("utm_source")) foundVia = `${params.get("utm_source")} (${params.get("utm_medium") ?? "link"})`;
        else if (params.get("gclid")) foundVia = "Google Ads";
        sessionStorage.setItem(
          "g2g_origin",
          JSON.stringify({
            foundVia: foundVia.slice(0, 200),
            campaign: (params.get("utm_campaign") ?? "").slice(0, 200),
            firstPage: window.location.pathname.slice(0, 200),
          })
        );
      }
    } catch {
      // Storage blocked: the email simply says "Not known".
    }

    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a");
      const href = link?.getAttribute("href");
      if (!href) return;
      const from = window.location.pathname;
      if (href.startsWith("tel:")) track("tel_click", { from });
      else if (href.startsWith("mailto:")) track("mailto_click", { from });
      else if (href === "/book") track("book_click", { from, label: link?.textContent?.trim().slice(0, 60) ?? "" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
