import { SmartLink } from "@/components/SmartLink";
import { delay, SectionHeader } from "@/components/site/ui";
import type { RelatedCard } from "@/lib/related";
import { PageIcon } from "../PageIcon";

// "Les også": links to related pages at the end of an information page.
export function RelatedCards({
  cards,
  eyebrow = "Les også",
  title = "Mer fra Bo Konsept",
}: {
  cards: RelatedCard[];
  eyebrow?: string;
  title?: string;
}) {
  const cols = cards.length === 4 ? "sm:grid-cols-2 xl:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <section aria-labelledby="related-title" className="border-y border-nordic-border bg-nordic-linen py-16 md:py-20">
      <div className="container-x">
        <SectionHeader id="related-title" kicker={eyebrow} title={title} />
        <div className={`mt-10 grid gap-6 ${cols}`}>
          {cards.map((c, i) => (
            <SmartLink
              key={c.href}
              href={c.href}
              data-reveal
              style={delay(i)}
              className="card card-hover group flex flex-col gap-4 p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-nordic-teal transition-colors duration-500 group-hover:bg-nordic-teal group-hover:text-white">
                  <PageIcon name={c.icon} size={22} />
                </span>
                <span className="rounded-full border border-nordic-border bg-nordic-alabaster px-3 py-1 text-xs font-semibold text-nordic-muted">
                  {c.label}
                </span>
              </div>
              <h3 className="font-editorial text-xl leading-snug font-semibold text-nordic-deep">{c.title}</h3>
              <p className="line-clamp-3 text-sm leading-relaxed text-nordic-muted">{c.text}</p>
              <span className="mt-auto inline-flex items-center gap-2 border-t border-nordic-border pt-4 text-sm font-semibold text-nordic-deep transition-colors group-hover:text-nordic-teal">
                Les mer
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </span>
            </SmartLink>
          ))}
        </div>
      </div>
    </section>
  );
}
