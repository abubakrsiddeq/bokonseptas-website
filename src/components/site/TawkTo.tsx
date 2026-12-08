"use client";

import { useEffect } from "react";

// Tawk.to live chat (same widget as the WordPress plugin). It is loaded only after
// the visitor interacts with the page or after a few seconds, so it never slows
// down the first paint.
const SRC = "https://embed.tawk.to/6a144a625568261c36f52063/1jpfk54tr";

export function TawkTo() {
  useEffect(() => {
    let done = false;
    const load = () => {
      if (done) return;
      done = true;
      cleanup();
      const s = document.createElement("script");
      s.async = true;
      s.src = SRC;
      s.charset = "UTF-8";
      s.setAttribute("crossorigin", "*");
      document.body.appendChild(s);
    };
    const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
    const timer = window.setTimeout(load, 6000);
    const cleanup = () => {
      window.clearTimeout(timer);
      events.forEach((ev) => window.removeEventListener(ev, load));
    };
    events.forEach((ev) => window.addEventListener(ev, load, { once: true, passive: true }));
    return cleanup;
  }, []);

  return null;
}
