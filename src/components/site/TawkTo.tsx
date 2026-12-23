"use client";

import { useEffect, useRef, useState } from "react";
import { Close, Message } from "@/components/icons";
import { readConsent, saveConsent, useConsent } from "@/lib/consent";

// Tawk.to live chat (same widget as the WordPress plugin). It sets cookies, so it
// loads only after the visitor has allowed the chat in the cookie banner. Then it
// waits for the first interaction or a few seconds, so it never slows down the
// first paint. Without consent a small button offers to start the chat.
const SRC = "https://embed.tawk.to/6a144a625568261c36f52063/1jpfk54tr";

type TawkApi = { onLoad?: () => void; maximize?: () => void };
declare global {
  interface Window {
    Tawk_API?: TawkApi;
  }
}

function loadTawk(open: boolean) {
  if (document.querySelector(`script[src="${SRC}"]`)) return;
  if (open) {
    window.Tawk_API = window.Tawk_API ?? {};
    window.Tawk_API.onLoad = () => window.Tawk_API?.maximize?.();
  }
  const s = document.createElement("script");
  s.async = true;
  s.src = SRC;
  s.charset = "UTF-8";
  s.setAttribute("crossorigin", "*");
  document.body.appendChild(s);
}

export function TawkTo() {
  const consent = useConsent();
  const openOnLoad = useRef(false);
  const [asking, setAsking] = useState(false);
  const allowed = consent?.chat === true;

  useEffect(() => {
    if (!allowed) return;
    if (openOnLoad.current) {
      loadTawk(true);
      return;
    }
    let done = false;
    const load = () => {
      if (done) return;
      done = true;
      cleanup();
      loadTawk(false);
    };
    const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
    const timer = window.setTimeout(load, 6000);
    const cleanup = () => {
      window.clearTimeout(timer);
      events.forEach((ev) => window.removeEventListener(ev, load));
    };
    events.forEach((ev) => window.addEventListener(ev, load, { once: true, passive: true }));
    return cleanup;
  }, [allowed]);

  // Not decided yet (the banner is showing) or chat already allowed
  if (consent == null || allowed) return null;

  const start = () => {
    openOnLoad.current = true;
    setAsking(false);
    saveConsent({ ...(readConsent() ?? { map: false }), chat: true });
  };

  return (
    <div className="fixed right-4 bottom-4 z-[60] flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {asking && (
        <div
          role="dialog"
          aria-label="Start chat"
          className="w-[min(320px,calc(100vw-2rem))] rounded-editorial border border-nordic-border bg-white p-5 shadow-[0_24px_60px_-20px_rgb(33_70_83/0.45)]"
        >
          <div className="flex items-start justify-between gap-3">
            <p className="font-editorial text-lg font-semibold text-nordic-deep">Chat med oss</p>
            <button
              type="button"
              onClick={() => setAsking(false)}
              aria-label="Lukk"
              className="-mt-1 -mr-1 grid size-8 place-items-center rounded-full text-nordic-muted hover:bg-nordic-linen"
            >
              <Close size={18} />
            </button>
          </div>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-nordic-muted">
            Chatten leveres av Tawk.to og setter informasjonskapsler. Vil du starte den?
          </p>
          <button type="button" onClick={start} className="btn btn-primary mt-4 w-full">
            Start chat
          </button>
        </div>
      )}
      <button
        type="button"
        onClick={() => setAsking((v) => !v)}
        aria-expanded={asking}
        aria-label="Chat med oss"
        className="grid size-14 place-items-center rounded-full bg-nordic-teal text-white shadow-[0_14px_30px_-12px_rgb(47_128_126/0.8)] transition-colors hover:bg-nordic-deep"
      >
        <Message size={24} />
      </button>
    </div>
  );
}
