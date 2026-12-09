import Link from "next/link";
import { Img } from "@/components/Img";
import { ArrowRight, Calendar, Check, ChevronRight, Clock, Phone } from "@/components/icons";
import { SmartLink } from "@/components/SmartLink";
import { delay, Dots } from "@/components/site/ui";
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
    <section className="relative isolate overflow-hidden bg-cream pt-32 pb-16 md:pt-40 md:pb-24">
      <div aria-hidden="true" className="absolute -top-40 right-[-10%] -z-10 size-[620px] rounded-full bg-[radial-gradient(circle_at_center,rgb(78_180_178/0.22),transparent_65%)]" />
      <div aria-hidden="true" className="absolute bottom-[-45%] left-[-8%] -z-10 size-[460px] rounded-full bg-[radial-gradient(circle_at_center,rgb(255_182_163/0.22),transparent_65%)]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-20 bg-gradient-to-b from-transparent to-white/70" />

      <div className={`container-x grid items-center gap-12 ${side ? "lg:grid-cols-[1.1fr_0.9fr] lg:gap-14" : ""}`}>
        <div className={side ? "" : "max-w-3xl"}>
          <nav aria-label="Brødsmuler" className="rise">
            <ol className="flex flex-wrap items-center gap-1.5 text-[14px] text-ink/55">
              <li>
                <Link href="/" className="transition-colors hover:text-ink">
                  Hjem
                </Link>
              </li>
              <li className="flex items-center gap-1.5">
                <ChevronRight size={14} />
                <span aria-current="page" className="text-ink/80">
                  {page.title}
                </span>
              </li>
            </ol>
          </nav>

          <span style={delay(1)} className="rise eyebrow mt-6 bg-white">
            <PageIcon name={page.icon} size={15} className="text-brand-600" />
            {page.eyebrow}
          </span>

          <h1
            style={delay(1)}
            className="rise mt-5 text-[clamp(2.1rem,1.3rem+3vw,3.5rem)] leading-[1.08] font-semibold tracking-tight text-ink"
          >
            {page.title}
          </h1>

          {page.intro && (
            <p style={delay(2)} className="rise mt-5 max-w-2xl text-[clamp(1.05rem,1rem+0.3vw,1.2rem)] leading-relaxed text-ink-soft">
              {page.intro}
            </p>
          )}

          <div style={delay(3)} className="rise mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] text-ink/55">
            <span className="flex items-center gap-2">
              <Calendar size={16} className="text-brand" />
              Oppdatert <time dateTime={page.updated}>{formatDate(page.updated)}</time>
            </span>
            {page.kind !== "legal" && (
              <span className="flex items-center gap-2">
                <Clock size={16} className="text-brand" />
                {page.readingMinutes} min lesetid
              </span>
            )}
          </div>

          {actions && (
            <div style={delay(4)} className="rise mt-8 flex flex-wrap items-center gap-3">
              {page.cta === "bth" ? (
                <SmartLink href="/botrygthjemme/" className="btn btn-primary">
                  Les om Bo Trygt Hjemme
                  <ArrowRight size={18} />
                </SmartLink>
              ) : (
                <SmartLink href="/kontakt-oss/" className="btn btn-primary">
                  Kontakt oss
                  <ArrowRight size={18} />
                </SmartLink>
              )}
              <a href={SITE.phoneHref} className="btn btn-light">
                <Phone size={18} className="text-brand-600" />
                {SITE.phone}
              </a>
            </div>
          )}
        </div>

        {side === "image" && page.image && (
          <div style={delay(2)} className="rise relative mx-auto w-full max-w-[540px]">
            <Dots className="absolute -top-6 -left-8 text-brand/30" />
            <div aria-hidden="true" className="absolute -inset-4 -z-10 rounded-[2.5rem] border-2 border-dashed border-brand/25" />
            <div className="overflow-hidden rounded-[2rem] shadow-lift">
              <Img
                src={page.image}
                alt={page.imageAlt}
                loading="eager"
                fetchPriority="high"
                blur
                sizes="(min-width: 1024px) 540px, 92vw"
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
      className={`relative overflow-hidden rounded-[2rem] bg-white p-7 shadow-lift ring-1 ring-ink/[0.06] md:p-8 ${inline ? "mb-12" : "rise"}`}
    >
      <span aria-hidden="true" className="absolute top-0 left-0 h-full w-1.5 bg-gradient-to-b from-brand to-accent" />
      <span aria-hidden="true" className="absolute -right-14 -bottom-14 size-44 rounded-full bg-brand-50" />
      <div className="relative flex items-center gap-3">
        <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand to-[#6bd6d4] text-white shadow-glow">
          <PageIcon name={page.icon} size={22} />
        </span>
        <p className="text-[1.15rem] font-semibold text-ink">Kort fortalt</p>
      </div>
      <ul className="relative mt-5 space-y-3.5">
        {page.summary.map((s) => (
          <li key={s.text} className="flex gap-3 text-[15.5px] leading-relaxed text-ink-soft">
            <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-brand/20">
              <Check size={14} />
            </span>
            <span dangerouslySetInnerHTML={{ __html: s.html }} />
          </li>
        ))}
      </ul>
    </aside>
  );
}
