"use client";

import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  getConsent,
  isLiveHost,
  setConsent,
  startAnalytics,
  subscribeConsent,
  trackEvent,
} from "@/lib/analytics";

const linkEvents = [
  { match: "https://wa.me/", event: "whatsapp_click" },
  { match: "tel:", event: "phone_click" },
  { match: "mailto:", event: "email_click" },
];

export default function Analytics() {
  // "pending" on the server, so the banner is never part of the static HTML.
  const consent = useSyncExternalStore(subscribeConsent, getConsent, () => "pending" as const);

  useEffect(() => {
    if (consent !== "granted" || !isLiveHost()) return;
    startAnalytics();

    const onClick = (e: MouseEvent) => {
      const href = (e.target as Element | null)?.closest?.("a[href]")?.getAttribute("href");
      const hit = href && linkEvents.find(({ match }) => href.startsWith(match));
      if (hit) trackEvent(hit.event, { page_path: window.location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [consent]);

  if (consent !== null) return null;

  return (
    <section className="consent" aria-label="Cookie choice">
      <p>
        Allow Google Analytics cookies?{" "}
        <Link className="link-btn" href="/privacy-policy">Privacy policy</Link>
      </p>
      <div>
        <button type="button" className="btn g" onClick={() => setConsent("denied")}>
          Decline
        </button>
        <button type="button" className="btn g" onClick={() => setConsent("granted")}>
          Accept
        </button>
      </div>
    </section>
  );
}
