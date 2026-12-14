import { Breadcrumbs, delay } from "./ui";

// Simple page top: breadcrumb, optional label, editorial heading and intro.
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
    <section className="pt-32 pb-12 md:pt-40 md:pb-16">
      <div className="container-x">
        <Breadcrumbs items={crumbs} />
        {children}
        <h1 style={delay(1)} className="rise page-title mt-5 max-w-4xl">
          {title}
        </h1>
        {intro && (
          <p style={delay(2)} className="rise mt-5 max-w-2xl text-lg leading-relaxed text-nordic-muted">
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
