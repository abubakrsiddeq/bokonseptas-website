import Link from "next/link";
import { ChevronRight } from "@/components/icons";

export function PageHero({
  title,
  intro,
  crumbs = [],
  children,
}: {
  title: string;
  intro?: string;
  crumbs?: { label: string; href: string }[];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-cream pt-36 pb-16 md:pt-44 md:pb-20">
      <div aria-hidden="true" className="absolute -top-40 right-[-10%] -z-10 size-[560px] rounded-full bg-[radial-gradient(circle_at_center,rgb(78_180_178/0.2),transparent_65%)]" />
      <div aria-hidden="true" className="absolute bottom-[-50%] left-[-8%] -z-10 size-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgb(255_182_163/0.2),transparent_65%)]" />
      <div className="container-x">
        <nav aria-label="Brødsmuler" className="rise">
          <ol className="flex flex-wrap items-center gap-1.5 text-[14px] text-ink/55">
            <li>
              <Link href="/" className="transition-colors hover:text-ink">
                Hjem
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.href} className="flex items-center gap-1.5">
                <ChevronRight size={14} />
                <Link href={c.href} className="transition-colors hover:text-ink">
                  {c.label}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
        {children}
        <h1
          style={{ "--d": 1 } as React.CSSProperties}
          className="rise mt-5 max-w-4xl text-[clamp(2.1rem,1.3rem+3vw,3.4rem)] leading-[1.1] font-semibold tracking-tight text-ink"
        >
          {title}
        </h1>
        {intro && (
          <p style={{ "--d": 2 } as React.CSSProperties} className="rise mt-5 max-w-2xl text-[17.5px] leading-relaxed">
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
