"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "@/components/icons";

export function ServiceCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);

  // Like the original: clicking outside the card closes it again
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  return (
    <div
      ref={ref}
      className={`group relative flex flex-col rounded-3xl bg-white/90 p-6 shadow-soft ring-1 backdrop-blur transition duration-500 ease-out-soft md:p-7 ${
        open ? "shadow-lift ring-brand/30" : "ring-ink/[0.06] hover:-translate-y-1.5 hover:shadow-lift"
      }`}
    >
      <div className="flex items-center gap-4">
        <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand to-[#6bd6d4] text-white shadow-glow transition-transform duration-500 ease-out-soft group-hover:scale-105 group-hover:-rotate-3">
          {icon}
        </span>
        <h3 className="text-[1.15rem] leading-snug font-semibold text-wrap text-ink">{title}</h3>
      </div>

      <div id={id} className="collapse-grid" data-open={open}>
        <div>
          <div className="pt-4 text-[14.5px] leading-[1.75] text-ink-soft">{children}</div>
        </div>
      </div>

      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="mt-5 inline-flex items-center gap-2 self-start rounded-full bg-brand px-5 py-2.5 text-[14.5px] font-semibold text-white transition duration-300 hover:bg-ink aria-expanded:bg-ink"
      >
        Les mer
        <ChevronDown size={17} className={`transition-transform duration-500 ${open ? "rotate-180" : ""}`} />
      </button>
    </div>
  );
}

/** Bullet list with the accent-coloured dots used on the original cards */
export function FeatureList({ items }: { items: string[] }) {
  return (
    <ul className="divide-y divide-ink/[0.05]">
      {items.map((t) => (
        <li key={t} className="flex gap-3.5 py-3">
          <span aria-hidden="true" className="mt-[0.6em] size-2 shrink-0 rounded-full bg-[#ff833e]" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}
