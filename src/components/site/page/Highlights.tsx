import { delay } from "@/components/site/ui";
import type { Highlight } from "@/lib/pages";
import { PageIcon } from "../PageIcon";

// Icon cards from a page's `highlights`. "strip": full width under the hero;
// "inline": two columns inside the text, where the Markdown has [[highlights]].
export function Highlights({
  items,
  title,
  variant,
}: {
  items: (Highlight & { html: string })[];
  title?: string;
  variant: "strip" | "inline";
}) {
  const strip = variant === "strip";
  const basis = strip
    ? "basis-full sm:basis-[calc(50%-0.625rem)] lg:basis-[calc(33.333%-0.84rem)]"
    : "basis-full sm:basis-[calc(50%-0.5rem)]";

  return (
    <section
      aria-label={title ? undefined : "Høydepunkter"}
      aria-labelledby={title ? "hl-title" : undefined}
      className={strip ? `relative z-10 ${title ? "pt-16 md:pt-20" : "-mt-8 md:-mt-12"}` : "my-10"}
    >
      <div className={strip ? "container-x" : ""}>
        {title && (
          <h2 id="hl-title" data-reveal className={strip ? "section-title mb-10 text-center" : "mb-6 text-[1.65rem] font-semibold text-ink"}>
            {title}
          </h2>
        )}
        <ul className={`flex flex-wrap justify-center ${strip ? "gap-5" : "gap-4"}`}>
          {items.map((h, i) => (
            <li
              key={h.title}
              data-reveal
              style={delay(i % 3)}
              className={`group ${basis} flex items-start gap-4 rounded-3xl bg-white p-5 shadow-soft sm:block sm:p-6 ring-1 ring-ink/[0.06] transition duration-500 ease-out-soft hover:-translate-y-1.5 hover:shadow-lift ${strip ? "md:p-7" : ""}`}
            >
              {h.icon.startsWith("/img/") ? (
                // illustration from the home page ("Hvorfor velge oss?")
                <span className="grid size-14 shrink-0 place-items-center rounded-full sm:size-18 bg-brand-50 ring-4 ring-brand-50/50 transition-transform duration-500 ease-out-soft group-hover:scale-110">
                  <PageIcon name={h.icon} size={28} />
                </span>
              ) : (
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl sm:size-13 bg-gradient-to-br from-brand to-[#6bd6d4] text-white shadow-glow transition-transform duration-500 ease-out-soft group-hover:scale-105 group-hover:-rotate-3">
                  <PageIcon name={h.icon} size={24} />
                </span>
              )}
              <div>
                <h3 className="text-[1.1rem] leading-snug font-semibold text-ink sm:mt-5">{h.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft sm:mt-2" dangerouslySetInnerHTML={{ __html: h.html }} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
