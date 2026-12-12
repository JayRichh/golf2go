"use client";

import { track } from "@vercel/analytics";
import { useEffect } from "react";

/** Conversion events for phone, email and Book Now links anywhere on the page, via one delegated listener. */
export function TrackClicks() {
  useEffect(() => {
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
