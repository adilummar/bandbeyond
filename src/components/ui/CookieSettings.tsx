"use client";

import { setConsent } from "@/lib/analytics";

/** Clears the saved choice, stops analytics and shows the banner again. */
export default function CookieSettings() {
  return (
    <button type="button" className="link-btn" onClick={() => setConsent(null)}>
      Cookie settings
    </button>
  );
}
