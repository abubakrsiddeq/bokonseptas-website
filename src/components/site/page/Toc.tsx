"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "@/components/icons";
import type { TocItem } from "@/lib/markdown";

// "På denne siden": sticky list of the page's headings on wide screens,
// highlighting the section being read.
export function TocNav({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const headings = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-100px 0px -62% 0px" },
    );
    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="På denne siden">
      <p className="text-[13px] font-semibold tracking-[0.08em] text-ink/50 uppercase">På denne siden</p>
      <ol className="mt-4 space-y-1 border-l-2 border-ink/[0.08]">
        {items.map((item) => {
          const on = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={on ? "location" : undefined}
                className={`-ml-0.5 block border-l-2 py-1.5 pl-4 text-[14.5px] leading-snug transition-colors duration-300 ${
                  on ? "border-brand font-semibold text-ink" : "border-transparent text-ink/60 hover:border-brand/40 hover:text-ink"
                }`}
              >
                {item.text}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** The same list for small screens, folded away until opened. */
export function MobileToc({ items }: { items: TocItem[] }) {
  return (
    <details className="group mb-10 rounded-2xl bg-brand-50/70 ring-1 ring-brand/15 lg:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 font-semibold text-ink [&::-webkit-details-marker]:hidden">
        På denne siden
        <ChevronDown size={18} className="text-brand-700 transition-transform duration-300 group-open:rotate-180" />
      </summary>
      <ol className="space-y-1 px-5 pb-4">
        {items.map((item, i) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className="flex gap-3 py-1.5 text-[15px] text-ink/75 hover:text-ink">
              <span className="w-5 shrink-0 font-semibold text-brand-700">{i + 1}</span>
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </details>
  );
}
