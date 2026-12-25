"use client";

import { useEffect, useId, useState } from "react";
import { SmartLink } from "@/components/SmartLink";
import { type Consent, NO_CONSENT, OPEN_SETTINGS, readConsent, saveConsent, SETTINGS_HASH, useConsent } from "@/lib/consent";

const CHOICES: { key: keyof Consent; title: string; text: string }[] = [
  {
    key: "stats",
    title: "Statistikk (Google Analytics)",
    text: "Viser oss hvor mange som besøker sidene og hva de leser, uten navn. Google setter informasjonskapsler.",
  },
  {
    key: "chat",
    title: "Chat (Tawk.to)",
    text: "Gjør det mulig å chatte med oss. Tawk.to setter informasjonskapsler for å holde samtalen i gang.",
  },
  {
    key: "map",
    title: "Kart (Google Maps)",
    text: "Viser kartet på kontaktsiden. Google får IP-adressen din og kan sette informasjonskapsler.",
  },
];

// Asks before any third-party service that sets cookies is loaded. Refusing is
// one click, like accepting, and the choice can be changed from the footer.
export function CookieBanner() {
  const consent = useConsent();
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const [draft, setDraft] = useState<Consent>(NO_CONSENT);
  const titleId = useId();

  // Reopen from the footer button or any link to #cookie-innstillinger
  useEffect(() => {
    const show = () => {
      setDraft(readConsent() ?? NO_CONSENT);
      setCustom(true);
      setOpen(true);
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (a && a.getAttribute("href")?.endsWith(SETTINGS_HASH)) {
        e.preventDefault();
        show();
      }
    };
    window.addEventListener(OPEN_SETTINGS, show);
    document.addEventListener("click", onClick);
    if (location.hash === SETTINGS_HASH) show();
    return () => {
      window.removeEventListener(OPEN_SETTINGS, show);
      document.removeEventListener("click", onClick);
    };
  }, []);

  // `undefined` = static HTML and hydration: the banner is in the HTML so a first-time
  // visitor sees it with the first paint (it used to appear only after the JavaScript
  // ran, which made it the late "largest paint"). CSS hides it before React runs when
  // a choice is already saved (html.bk-chosen) or JavaScript is off.
  const pending = consent === undefined;
  const visible = open || pending || consent === null;
  if (!visible) return null;

  const choose = (c: Consent) => {
    saveConsent(c);
    setOpen(false);
    setCustom(false);
  };

  return (
    <section
      role="dialog"
      aria-labelledby={titleId}
      data-consent-pending={pending ? "" : undefined}
      className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-[680px] rounded-editorial border border-nordic-border bg-white p-5 text-nordic-ink shadow-[0_24px_60px_-20px_rgb(33_70_83/0.45)] sm:inset-x-5 sm:bottom-5 md:p-7"
    >
      <h2 id={titleId} className="font-editorial text-xl font-semibold text-nordic-deep md:text-2xl">
        Vi bruker informasjonskapsler
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-nordic-muted">
        Vi vil gjerne se hvordan nettstedet brukes, og chatten og kartet kommer fra andre. Alt dette setter
        informasjonskapsler, så vi spør deg først. Vi bruker ikke annonsesporing. Les mer om{" "}
        <SmartLink href="/informasjonskapsler/" className="font-medium text-nordic-teal underline underline-offset-4">
          informasjonskapsler
        </SmartLink>
        .
      </p>

      {custom && (
        <ul className="mt-5 space-y-3">
          <li className="flex items-start justify-between gap-4 rounded-2xl bg-nordic-alabaster p-4">
            <span>
              <span className="block text-sm font-semibold text-nordic-deep">Nødvendige</span>
              <span className="mt-0.5 block text-[13px] leading-relaxed text-nordic-muted">
                Husker valget ditt om informasjonskapsler.
              </span>
            </span>
            <span className="shrink-0 pt-0.5 text-xs font-semibold text-nordic-muted">Alltid på</span>
          </li>
          {CHOICES.map((c) => (
            <li key={c.key}>
              <label className="flex cursor-pointer items-start justify-between gap-4 rounded-2xl bg-nordic-alabaster p-4">
                <span>
                  <span className="block text-sm font-semibold text-nordic-deep">{c.title}</span>
                  <span className="mt-0.5 block text-[13px] leading-relaxed text-nordic-muted">{c.text}</span>
                </span>
                <input
                  type="checkbox"
                  checked={draft[c.key]}
                  onChange={(e) => setDraft({ ...draft, [c.key]: e.target.checked })}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className="relative mt-0.5 h-6 w-11 shrink-0 rounded-full bg-nordic-border transition-colors peer-checked:bg-nordic-teal peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-nordic-teal after:absolute after:top-0.5 after:left-0.5 after:size-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:after:translate-x-5"
                />
              </label>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 flex flex-wrap gap-2.5">
        {custom ? (
          <button type="button" onClick={() => choose(draft)} className="btn btn-primary">
            Lagre valg
          </button>
        ) : (
          <button type="button" onClick={() => setCustom(true)} className="btn btn-light">
            Velg selv
          </button>
        )}
        {/* Refuse and accept look the same: refusing must be as easy as accepting */}
        <button type="button" onClick={() => choose(NO_CONSENT)} className="btn btn-dark">
          Bare nødvendige
        </button>
        <button type="button" onClick={() => choose({ stats: true, chat: true, map: true })} className="btn btn-dark">
          Godta alle
        </button>
      </div>
    </section>
  );
}

/** Footer button that reopens the choices */
export function ConsentSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS))} className={className}>
      Cookie-innstillinger
    </button>
  );
}
