"use client";

import { useEffect } from "react";

// Logs every tap on a phone number link (tel:) so the admin can see how many
// people call from the site, from which page and which button. It never
// blocks or delays the call itself.
function sourceFor(el: Element) {
  if (el.closest(".mobile-bar")) return "Mobile Call Bar";
  if (el.closest("header, .nav")) return "Header";
  if (el.closest(".hero")) return "Homepage Hero";
  if (el.closest(".page-hero, .svc-hero")) return "Page Hero";
  if (el.closest(".quote-card")) return "Quote Sidebar";
  if (el.closest(".cta-band, .cta")) return "Bottom Call To Action";
  if (el.closest("footer")) return "Footer";
  if (el.closest(".quote-wrap, .quote-page, form")) return "Quote Page";
  return "Other";
}

export function CallTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const link = target?.closest?.('a[href^="tel:"]');
      if (!link) return;
      const page = window.location.pathname;
      if (page.startsWith("/admin")) return;

      // one log per button per 20 seconds, so double taps don't count twice
      let source = sourceFor(link);
      if (page.startsWith("/quote") && !["Header", "Mobile Call Bar", "Footer"].includes(source)) source = "Quote Page";
      const key = `sp-call:${page}:${source}`;
      try {
        const last = Number(sessionStorage.getItem(key) || 0);
        if (Date.now() - last < 20000) return;
        sessionStorage.setItem(key, String(Date.now()));
      } catch {
        /* storage can be blocked; still log */
      }

      const body = JSON.stringify({ page, source, referrer: document.referrer });
      try {
        if (navigator.sendBeacon) {
          navigator.sendBeacon("/api/track/call", new Blob([body], { type: "application/json" }));
          return;
        }
      } catch {
        /* fall through to fetch */
      }
      fetch("/api/track/call", { method: "POST", body, keepalive: true }).catch(() => {});
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
