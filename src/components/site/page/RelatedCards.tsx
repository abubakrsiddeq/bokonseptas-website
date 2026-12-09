import { ArrowRight } from "@/components/icons";
import { SmartLink } from "@/components/SmartLink";
import { delay } from "@/components/site/ui";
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
    <section aria-labelledby="related-title" className="bg-cream py-16 md:py-20">
      <div className="container-x">
        <div data-reveal className="max-w-2xl">
          <span className="eyebrow mb-3 bg-white">{eyebrow}</span>
          <h2 id="related-title" className="section-title">
            {title}
          </h2>
        </div>
        <div className={`mt-10 grid gap-6 ${cols}`}>
          {cards.map((c, i) => (
            <SmartLink
              key={c.href}
              href={c.href}
              data-reveal
              style={delay(i)}
              className="group flex flex-col rounded-3xl bg-white p-7 shadow-soft ring-1 ring-ink/[0.06] transition duration-500 ease-out-soft hover:-translate-y-1.5 hover:shadow-lift"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand/15 transition-colors duration-500 group-hover:bg-brand group-hover:text-white">
                  <PageIcon name={c.icon} size={22} />
                </span>
                <span className="rounded-full bg-sand/70 px-3 py-1 text-[12.5px] font-semibold text-ink/70">{c.label}</span>
              </div>
              <h3 className="mt-5 text-[1.15rem] leading-snug font-semibold text-ink transition-colors group-hover:text-brand-700">
                {c.title}
              </h3>
              <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-ink-soft">{c.text}</p>
              <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[15px] font-semibold text-brand-700">
                Les mer
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </span>
            </SmartLink>
          ))}
        </div>
      </div>
    </section>
  );
}
