"use client";

// Visitor statistics. Loaded only after the visitor allows "Statistikk" in the
// cookie banner (ekomloven § 3-15), so nothing reaches Google before that.
//
// The ID decides how it loads:
//   GTM-…  Google tag container. GTM-5SR65WKF carries the GA4 property
//          G-ZC4VN5NHLH, set up in Google Analytics / Tag Manager.
//   G-…    Google Analytics 4 straight through gtag.js.
export const ANALYTICS_ID = "GTM-5SR65WKF";

type DataLayer = unknown[];
declare global {
  interface Window {
    dataLayer?: DataLayer;
  }
}

const isGtm = ANALYTICS_ID.startsWith("GTM-");
const SRC = isGtm
  ? `https://www.googletagmanager.com/gtm.js?id=${ANALYTICS_ID}`
  : `https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_ID}`;

let loaded = false;

// gtag() must push the `arguments` object itself, not an array
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function gtag(...args: unknown[]) {
  // eslint-disable-next-line prefer-rest-params
  (window.dataLayer ??= []).push(arguments);
}

export function loadAnalytics() {
  if (loaded || !ANALYTICS_ID) return;
  loaded = true;
  window.dataLayer ??= [];
  // Consent Mode v2: statistics allowed, advertising never (the banner does not ask for it)
  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("set", "ads_data_redaction", true);
  // Same start as the snippet Google gives for this container
  gtag("js", new Date());
  if (!isGtm) gtag("config", ANALYTICS_ID);
  const s = document.createElement("script");
  s.async = true;
  s.src = SRC;
  document.head.appendChild(s);
}

/** Sends a GA4 event (e.g. `generate_lead`) if statistics are running */
export function trackEvent(name: string, params: Record<string, string | number> = {}) {
  if (loaded) gtag("event", name, params);
}
