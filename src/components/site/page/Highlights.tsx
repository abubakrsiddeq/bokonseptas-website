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
    ? "basis-full sm:basis-[calc(50%-0.75rem)] lg:basis-[calc(33.333%-1rem)]"
    : "basis-full sm:basis-[calc(50%-0.5rem)]";

  return (
    <section
      aria-label={title ? undefined : "Høydepunkter"}
      aria-labelledby={title ? "hl-title" : undefined}
      className={strip ? "border-y border-nordic-border bg-nordic-linen py-16 md:py-20" : "my-10"}
    >
      <div className={strip ? "container-x" : ""}>
        {title && (
          <h2
            id="hl-title"
            data-reveal
            className={strip ? "section-title mb-10" : "mb-6 font-editorial text-[1.9rem] leading-tight font-semibold text-nordic-deep"}
          >
            {title}
          </h2>
        )}
        <ul className={`flex flex-wrap ${strip ? "gap-6" : "gap-4"}`}>
          {items.map((h, i) => (
            <li
              key={h.title}
              data-reveal
              style={delay(i % 3)}
              className={`card card-hover ${basis} flex flex-col gap-3 ${strip ? "p-7" : "p-6"}`}
            >
              <div className="flex items-center justify-between">
                {h.icon.startsWith("/img/") ? (
                  // illustration from the home page ("Hvorfor velge oss?")
                  <span className="grid size-12 place-items-center rounded-full bg-brand-50">
                    <PageIcon name={h.icon} size={22} />
                  </span>
                ) : (
                  <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-nordic-teal">
                    <PageIcon name={h.icon} size={22} />
                  </span>
                )}
                <span className="font-fmono text-xs text-nordic-muted">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="font-editorial text-xl leading-snug font-semibold text-nordic-deep">{h.title}</h3>
              <p className="text-sm leading-relaxed text-nordic-muted" dangerouslySetInnerHTML={{ __html: h.html }} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
