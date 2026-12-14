import Link from "next/link";
import type { CSSProperties } from "react";
import { ChevronRight } from "@/components/icons";

/** Stagger delay for [data-reveal] elements: delay(2) → 180ms */
export const delay = (n: number) => ({ "--d": n }) as CSSProperties;

/** "Hjem › …" trail at the top of a page. The last item is the current page. */
export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Brødsmuler" className="rise">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-nordic-muted">
        <li>
          <Link href="/" className="transition-colors hover:text-nordic-deep">
            Hjem
          </Link>
        </li>
        {items.map((c) => (
          <li key={c.label} className="flex items-center gap-1.5">
            <ChevronRight size={14} className="text-nordic-muted/60" />
            {c.href ? (
              <Link href={c.href} className="transition-colors hover:text-nordic-deep">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-nordic-deep">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Kicker + heading (+ optional text) at the top of a section */
export function SectionHeader({
  kicker,
  title,
  text,
  id,
  className = "",
}: {
  kicker?: string;
  title: string;
  text?: string;
  id?: string;
  className?: string;
}) {
  return (
    <div data-reveal className={`flex flex-col gap-2 ${className}`}>
      {kicker && <span className="kicker">{kicker}</span>}
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {text && <p className="mt-1 max-w-2xl text-base text-nordic-muted">{text}</p>}
    </div>
  );
}
