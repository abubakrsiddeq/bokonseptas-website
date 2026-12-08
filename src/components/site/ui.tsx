import type { CSSProperties } from "react";

/** Stagger delay for [data-reveal] elements: delay(2) → 180ms */
export const delay = (n: number) => ({ "--d": n }) as CSSProperties;

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  id,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  id?: string;
}) {
  return (
    <div
      data-reveal
      className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}
    >
      {eyebrow && <span className="eyebrow mb-4">{eyebrow}</span>}
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-[17px] text-ink-soft">{subtitle}</p>}
    </div>
  );
}

/** Decorative dotted grid used behind images */
export function Dots({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} width="120" height="120" viewBox="0 0 120 120">
      <defs>
        <pattern id="bk-dots" width="15" height="15" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="2" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="120" height="120" fill="url(#bk-dots)" />
    </svg>
  );
}
