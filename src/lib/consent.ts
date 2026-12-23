"use client";

import { useSyncExternalStore } from "react";

// The visitor's choice about third-party services that set cookies
// (ekomloven § 3-15: consent first, as easy to refuse as to accept).
// Stored in localStorage; storing the choice itself needs no consent.

export type Consent = {
  /** Tawk.to live chat */
  chat: boolean;
  /** Google Maps on the contact page */
  map: boolean;
};

export const CONSENT_KEY = "bk-consent";
const VERSION = 1;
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
      if (v.v === VERSION) cached = { chat: v.chat === true, map: v.map === true };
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
  window.dispatchEvent(new Event(CHANGE));
  // Chat was allowed and is now refused: remove what Tawk.to stored and reload,
  // because its script cannot be unloaded.
  if (before?.chat && !c.chat) {
    clearTawk();
    window.location.reload();
  }
}

export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS));
}

function clearTawk() {
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (/^(__)?tawk|^twk_|^TawkConnectionTime/i.test(name)) {
      for (const domain of ["", `; domain=${location.hostname}`, `; domain=.${location.hostname}`]) {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
      }
    }
  }
  for (const store of [localStorage, sessionStorage]) {
    for (const key of Object.keys(store)) {
      if (/^(twk_|tawk)/i.test(key)) store.removeItem(key);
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
