/* Google Analytics 4 for bnbeyond.in. Nothing loads, and no cookie is set,
   until the visitor accepts in the consent banner (components/ui/Analytics.tsx).
   Never send names, emails, phone numbers or message text as event parameters. */

export const GA_ID = "G-5P54PJBYHQ";

/** Only the live site reports, so local and preview builds don't add false visits. */
const liveHosts = ["bnbeyond.in", "www.bnbeyond.in"];
export const isLiveHost = () => liveHosts.includes(window.location.hostname);

export type Consent = "granted" | "denied" | null;

const KEY = "analytics-consent";
const listeners = new Set<() => void>();
// Used when the browser blocks localStorage; the choice then lasts for this page load.
let memory: Consent = null;

export function getConsent(): Consent {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "granted" || saved === "denied") return saved;
  } catch {}
  return memory;
}

export function setConsent(value: Consent) {
  memory = value;
  try {
    if (value) localStorage.setItem(KEY, value);
    else localStorage.removeItem(KEY);
  } catch {}
  if (value !== "granted") stopAnalytics();
  listeners.forEach((notify) => notify());
}

export function subscribeConsent(notify: () => void) {
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
}

type GaWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
} & Record<`ga-disable-${string}`, boolean | undefined>;

export function startAnalytics() {
  const w = window as unknown as GaWindow;
  w[`ga-disable-${GA_ID}`] = false;
  if (w.gtag) return;

  const dataLayer = (w.dataLayer = w.dataLayer || []);
  // gtag.js only reads real `arguments` objects, not arrays.
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    dataLayer.push(arguments);
  };
  w.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  w.gtag("js", new Date());
  w.gtag("config", GA_ID);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

function stopAnalytics() {
  (window as unknown as GaWindow)[`ga-disable-${GA_ID}`] = true;
  const domain = window.location.hostname.replace(/^www\./, "");
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!/^_ga(_|$)/.test(name)) continue;
    document.cookie = `${name}=; Max-Age=0; path=/`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${domain}`;
  }
}

/** Does nothing until the visitor has accepted analytics. */
export function trackEvent(name: string, params: Record<string, string> = {}) {
  if (getConsent() !== "granted") return;
  (window as unknown as GaWindow).gtag?.("event", name, params);
}
