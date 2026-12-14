import { Img } from "@/components/Img";
import { ArrowRight, Calendar, Check, Clock, Phone } from "@/components/icons";
import { SmartLink } from "@/components/SmartLink";
import { Breadcrumbs, delay } from "@/components/site/ui";
import { formatDate } from "@/lib/posts";
import type { Page } from "@/lib/pages";
import { SITE } from "@/lib/site";
import { PageIcon } from "../PageIcon";

// Top of an information page: breadcrumb, label, heading, intro, buttons,
// and on the right either the page's picture or a "Kort fortalt" card.
export function InfoHero({ page }: { page: Page }) {
  const side = page.image ? "image" : page.summary.length > 0 ? "summary" : null;
  const actions = page.kind === "service" || page.kind === "about" || page.kind === "article";

  return (
    <section className="pt-32 pb-14 md:pt-40 md:pb-20">
      <div className={`container-x grid items-center gap-12 ${side ? "lg:grid-cols-[1.1fr_0.9fr] lg:gap-14" : ""}`}>
        <div className={side ? "" : "max-w-3xl"}>
          <Breadcrumbs items={[{ label: page.title }]} />

          <span style={delay(1)} className="rise eyebrow mt-6">
            <PageIcon name={page.icon} size={14} />
            {page.eyebrow}
          </span>

          <h1 style={delay(1)} className="rise page-title mt-5">
            {page.title}
          </h1>

          {page.intro && (
            <p style={delay(2)} className="rise mt-5 max-w-2xl text-lg leading-relaxed text-nordic-muted">
              {page.intro}
            </p>
          )}

          <div style={delay(3)} className="rise mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-nordic-muted">
            <span className="flex items-center gap-2">
              <Calendar size={16} className="text-nordic-teal" />
              Oppdatert{" "}
              <time dateTime={page.updated} className="font-fmono text-xs tabular-nums">
                {formatDate(page.updated)}
              </time>
            </span>
            {page.kind !== "legal" && (
              <span className="flex items-center gap-2">
                <Clock size={16} className="text-nordic-teal" />
                {page.readingMinutes} min lesetid
              </span>
            )}
          </div>

          {actions && (
            <div style={delay(4)} className="rise mt-8 flex flex-wrap items-center gap-3">
              {page.cta === "bth" ? (
                <SmartLink href="/botrygthjemme/" className="btn btn-primary">
                  Les om Bo Trygt Hjemme
                  <ArrowRight size={16} />
                </SmartLink>
              ) : (
                <SmartLink href="/kontakt-oss/" className="btn btn-primary">
                  Kontakt oss
                  <ArrowRight size={16} />
                </SmartLink>
              )}
              <a href={SITE.phoneHref} className="btn btn-light">
                <Phone size={16} className="text-nordic-teal" />
                {SITE.phone}
              </a>
            </div>
          )}
        </div>

        {side === "image" && page.image && (
          <div style={delay(2)} className="rise mx-auto w-full max-w-[560px]">
            <div className="overflow-hidden rounded-editorial border border-nordic-border bg-white shadow-sm">
              <Img
                src={page.image}
                alt={page.imageAlt}
                loading="eager"
                fetchPriority="high"
                blur
                sizes="(min-width: 1024px) 560px, 92vw"
                className="h-auto w-full"
              />
            </div>
          </div>
        )}

        {side === "summary" && <SummaryCard page={page} />}
      </div>
    </section>
  );
}

/** "Kort fortalt": the page's main points in a card. */
export function SummaryCard({ page, inline = false }: { page: Page; inline?: boolean }) {
  return (
    <aside
      aria-label="Kort fortalt"
      style={inline ? undefined : delay(2)}
      className={`card p-7 md:p-8 ${inline ? "mb-12" : "rise"}`}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="font-editorial text-2xl font-semibold text-nordic-deep">Kort fortalt</p>
        <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-nordic-teal">
          <PageIcon name={page.icon} size={22} />
        </span>
      </div>
      <ul className="mt-5 space-y-3.5 border-t border-nordic-border pt-5">
        {page.summary.map((s) => (
          <li key={s.text} className="flex gap-3 text-[15px] leading-relaxed text-nordic-muted">
            <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-50 text-nordic-teal">
              <Check size={14} />
            </span>
            <span dangerouslySetInnerHTML={{ __html: s.html }} />
          </li>
        ))}
      </ul>
    </aside>
  );
}
