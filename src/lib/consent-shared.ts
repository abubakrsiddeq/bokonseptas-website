// Shared by the client consent store and the server layout (no "use client",
// so the server can read the values).

export const CONSENT_KEY = "bk-consent";
// 2: statistics added. A choice saved as version 1 never covered statistics,
// so the banner asks again.
export const CONSENT_VERSION = 2;

/** Class on <html> when a valid choice is saved: hides the server-rendered banner before React runs */
export const CHOSEN_CLASS = "bk-chosen";

/** Inline <head> script: runs before first paint, so a returning visitor never sees the banner flash */
export const CONSENT_BOOT = `try{var c=JSON.parse(localStorage.getItem(${JSON.stringify(CONSENT_KEY)}));if(c&&c.v===${CONSENT_VERSION})document.documentElement.classList.add(${JSON.stringify(CHOSEN_CLASS)})}catch(e){}`;
