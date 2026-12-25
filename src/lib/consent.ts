"use client";

import { useSyncExternalStore } from "react";
import { CHOSEN_CLASS, CONSENT_KEY, CONSENT_VERSION } from "@/lib/consent-shared";

// The visitor's choice about third-party services that set cookies
// (ekomloven § 3-15: consent first, as easy to refuse as to accept).
// Stored in localStorage; storing the choice itself needs no consent.

export type Consent = {
  /** Visitor statistics (Google Analytics through Google Tag Manager) */
  stats: boolean;
  /** Tawk.to live chat */
  chat: boolean;
  /** Google Maps on the contact page */
  map: boolean;
};

export { CONSENT_KEY };
const VERSION = CONSENT_VERSION;
/** Nothing allowed beyond what is strictly necessary */
export const NO_CONSENT: Consent = { stats: false, chat: false, map: false };
const CHANGE = "bk-consent-change";
/** Event that opens the settings panel (footer button, links to #cookie-innstillinger) */
export const OPEN_SETTINGS = "bk-consent-open";
export const SETTINGS_HASH = "#cookie-innstillinger";

let cachedRaw: string | null = null;
let cached: Consent | null = null;

export function readConsent(): Consent | null {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
  if (raw === cachedRaw) return cached;
  cachedRaw = raw;
  cached = null;
  if (raw) {
    try {
      const v = JSON.parse(raw) as Partial<Consent> & { v?: number };
      if (v.v === VERSION) cached = { stats: v.stats === true, chat: v.chat === true, map: v.map === true };
    } catch {
      // unreadable: ask again
    }
  }
  return cached;
}

export function saveConsent(c: Consent) {
  const before = readConsent();
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ v: VERSION, ...c, at: new Date().toISOString() }));
  } catch {
    // private mode: the choice lasts for this page only
  }
  document.documentElement.classList.add(CHOSEN_CLASS);
  window.dispatchEvent(new Event(CHANGE));
  // A service was allowed and is now refused: remove what it stored and reload,
  // because its script cannot be unloaded.
  const stopChat = before?.chat && !c.chat;
  const stopStats = before?.stats && !c.stats;
  if (stopChat) clearStorage(/^(__)?tawk|^twk_|^TawkConnectionTime/i, /^(twk_|tawk)/i);
  if (stopStats) clearStorage(/^_ga(_|$)|^_gid$|^_gat/, null);
  if (stopChat || stopStats) window.location.reload();
}

/** Allow one more service, keeping the rest of the saved choice */
export function allow(key: keyof Consent) {
  saveConsent({ ...(readConsent() ?? NO_CONSENT), [key]: true });
}

export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS));
}

function clearStorage(cookies: RegExp, keys: RegExp | null) {
  // Analytics cookies sit on the registrable domain (.bokonseptas.no), not the host
  const host = location.hostname;
  const base = host.split(".").slice(-2).join(".");
  const domains = ["", `; domain=${host}`, `; domain=.${host}`, `; domain=.${base}`];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (cookies.test(name)) {
      for (const domain of domains) {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
      }
    }
  }
  if (!keys) return;
  for (const store of [localStorage, sessionStorage]) {
    for (const key of Object.keys(store)) {
      if (keys.test(key)) store.removeItem(key);
    }
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/**
 * The saved choice: `undefined` while rendering on the server and during
 * hydration, `null` when the visitor has not chosen yet.
 */
export function useConsent(): Consent | null | undefined {
  return useSyncExternalStore(subscribe, readConsent, () => undefined);
}
