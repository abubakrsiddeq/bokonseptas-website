"use client";

import { useState } from "react";
import { eyebrow } from "./styles";

const PANELS = {
  p: {
    label: "For pårørende",
    items: [
      ["Trygghet i hverdagen", "Enkel sporing og varsling som gir ro uten å begrense friheten."],
      ["Tilpasset bolig", "Praktiske grep som gjør hjemmet oversiktlig og trygt."],
      ["Faglig støtte", "Råd og læringsressurser utviklet av norsk helsepersonell."],
    ],
  },
  k: {
    label: "For kommuner",
    items: [
      ["Bo Trygt Hjemme-reformen", "Støtter Meld. St. 24 (2024–2028) med målrettet velferdsteknologi."],
      ["Administrativ tildeling", "Sømløs oppfølging for boligtilpasning og tjenestetildeling."],
      ["Kompetanseportalen", "Fleksibelt læringsverktøy for kommunale helseteam."],
    ],
  },
} as const;

type Key = keyof typeof PANELS;

export function Audience() {
  const [active, setActive] = useState<Key>("p");
  const keys = Object.keys(PANELS) as Key[];

  // Arrow keys move between the two tabs, as the ARIA tabs pattern expects
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const next = active === "p" ? "k" : "p";
    setActive(next);
    document.getElementById(`aud-tab-${next}`)?.focus();
  };

  return (
    <section className="container-x pb-20">
      <div
        data-reveal
        className="flex flex-col items-start justify-between gap-8 rounded-editorial border border-nordic-border bg-white p-6 md:p-8 lg:flex-row lg:items-center"
      >
        <div className="flex flex-col gap-3">
          <span className={eyebrow}>Tilpasset veiledning</span>
          <div
            role="tablist"
            aria-label="Velg målgruppe"
            onKeyDown={onKeyDown}
            className="inline-flex w-fit rounded-full border border-nordic-border bg-nordic-linen p-1"
          >
            {keys.map((k) => (
              <button
                key={k}
                id={`aud-tab-${k}`}
                type="button"
                role="tab"
                aria-selected={active === k}
                aria-controls={`aud-panel-${k}`}
                tabIndex={active === k ? 0 : -1}
                onClick={() => setActive(k)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  active === k ? "bg-nordic-teal text-white shadow-sm" : "text-nordic-muted hover:text-nordic-deep"
                }`}
              >
                {PANELS[k].label}
              </button>
            ))}
          </div>
        </div>

        {keys.map((k) => (
          <div
            key={k}
            id={`aud-panel-${k}`}
            role="tabpanel"
            aria-labelledby={`aud-tab-${k}`}
            hidden={active !== k}
            className="grid flex-1 grid-cols-1 gap-6 md:grid-cols-3"
          >
            {PANELS[k].items.map(([title, text]) => (
              <div key={title} className="flex flex-col gap-1">
                <span className="text-sm font-bold text-nordic-deep">{title}</span>
                <span className="text-sm leading-relaxed text-nordic-muted">{text}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
