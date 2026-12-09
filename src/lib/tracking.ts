// Attribution capture and consent-gated tags. Tag IDs are placeholders until supplied.
const ATTR_KEY = "i1-attribution";
const CONSENT_KEY = "i1-consent";
const PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "gbraid", "wbraid", "fbclid"];

export function captureAttribution() {
  const q = new URLSearchParams(window.location.search);
  const found: Record<string, string> = {};
  for (const k of PARAMS) {
    const v = q.get(k);
    if (v) found[k] = v;
  }
  const fbc = document.cookie.match(/_fbc=([^;]+)/)?.[1];
  if (fbc) found["fbc"] = fbc;
  if (Object.keys(found).length) {
    found["landing_page"] = window.location.pathname;
    sessionStorage.setItem(ATTR_KEY, JSON.stringify(found));
  }
}
export function getAttribution(): Record<string, string> {
  try { return JSON.parse(sessionStorage.getItem(ATTR_KEY) ?? "{}"); } catch { return {}; }
}

export type Consent = "accepted" | "rejected" | null;
export const getConsent = (): Consent => (localStorage.getItem(CONSENT_KEY) as Consent) ?? null;
export function setConsent(c: "accepted" | "rejected") {
  localStorage.setItem(CONSENT_KEY, c);
  if (c === "accepted") loadTags();
}

let loaded = false;
export function loadTags() {
  if (loaded) return;
  loaded = true;
  // GA4, Google Ads and Meta Pixel load here once IDs are supplied: [GA4 ID], [Google Ads ID], [Meta Pixel ID].
}

export type TrackEvent = "enquiry_started" | "enquiry_sent" | "call" | "whatsapp" | "brochure_download";
export function track(event: TrackEvent, data: Record<string, unknown> = {}) {
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push({ event, ...data });
}
