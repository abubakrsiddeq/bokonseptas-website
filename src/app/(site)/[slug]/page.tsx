import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Img } from "@/components/Img";
import { JsonLd } from "@/components/JsonLd";
import { ArrowLeft, Calendar, Clock, Mail, Phone, UserIcon } from "@/components/icons";
import { CtaBox } from "@/components/site/CtaBox";
import { Faq } from "@/components/site/Faq";
import { PageHero } from "@/components/site/PageHero";
import { Highlights } from "@/components/site/page/Highlights";
import { InfoHero, SummaryCard } from "@/components/site/page/InfoHero";
import { RelatedCards } from "@/components/site/page/RelatedCards";
import { MobileToc, TocNav } from "@/components/site/page/Toc";
import { PostCard } from "@/components/site/PostCard";
import { SectionHeader } from "@/components/site/ui";
import type { TocItem } from "@/lib/markdown";
import { ogSrc } from "@/lib/images";
import { pageTitle, siteOg } from "@/lib/meta";
import { getAllPages, getPage, type Page } from "@/lib/pages";
import { formatDate, getAllPosts, getPost, type Post } from "@/lib/posts";
import { resolveRelated } from "@/lib/related";
import { abs, breadcrumbJsonLd, faqJsonLd, graph, ORG_ID, WEBSITE_ID } from "@/lib/seo";
import { SITE } from "@/lib/site";

// Blog posts (content/posts) and information pages (content/pages) share the
// /<slug>/ address space, like on WordPress. Every one is pre-rendered at
// build time; unknown slugs become the 404 page.
export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = [...getAllPages().map((p) => p.slug), ...getAllPosts().map((p) => p.slug)];
  const dupe = slugs.find((s, i) => slugs.indexOf(s) !== i);
  if (dupe) throw new Error(`"${dupe}" exists both in content/pages and content/posts.`);
  return slugs.map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getPage(slug);
  if (page) {
    const title = page.seoTitle ?? page.title;
    return {
      title: pageTitle(title),
      description: page.description,
      alternates: { canonical: `/${page.slug}/` },
      openGraph: siteOg({
        type: page.kind === "article" ? "article" : "website",
        title,
        description: page.description,
        url: `/${page.slug}/`,
        ...(page.image ? { images: [{ url: ogSrc(page.image), width: 1200, height: 630, alt: page.imageAlt }] } : {}),
      }),
    };
  }
  const post = getPost(slug);
  if (!post) return {};
  const description = post.seoDescription ?? post.excerpt;
  return {
    title: pageTitle(post.seoTitle ?? post.title),
    description,
    alternates: { canonical: `/${post.slug}/` },
    openGraph: siteOg({
      type: "article",
      title: post.seoTitle ?? post.title,
      description,
      url: `/${post.slug}/`,
      publishedTime: post.date,
      modifiedTime: post.updated,
      authors: [post.author],
      tags: post.tags,
      images: [{ url: ogSrc(post.image), width: 1200, height: 630, alt: post.title }],
    }),
  };
}

export default async function SlugPage({ params }: Props) {
  const { slug } = await params;
  const page = getPage(slug);
  if (page) return <InfoPage page={page} />;
  const post = getPost(slug);
  if (!post) notFound();
  return <PostPage post={post} />;
}

function pageJsonLd(page: Page) {
  const url = abs(`/${page.slug}/`);
  const base = {
    "@id": `${url}#webpage`,
    url,
    name: page.seoTitle ?? page.title,
    description: page.description,
    inLanguage: "nb-NO",
    isPartOf: { "@id": WEBSITE_ID },
    dateModified: page.updated,
  };
  const nodes: Record<string, unknown>[] = [breadcrumbJsonLd([{ name: page.title, path: `/${page.slug}/` }])];
  if (page.kind === "about") {
    nodes.push({ "@type": "AboutPage", ...base, about: { "@id": ORG_ID } });
  } else if (page.kind === "article") {
    nodes.push({
      "@type": "Article",
      ...base,
      headline: page.title,
      author: { "@id": ORG_ID },
      publisher: { "@id": ORG_ID },
      mainEntityOfPage: url,
      ...(page.image ? { image: abs(ogSrc(page.image)) } : {}),
    });
  } else {
    nodes.push({ "@type": "WebPage", ...base });
  }
  if (page.kind === "service" && page.service) {
    nodes.push({
      "@type": "Service",
      name: page.title,
      serviceType: page.service.type,
      description: page.description,
      url,
      provider: { "@id": ORG_ID },
      areaServed: page.service.area,
    });
  }
  if (page.faq.length > 0) nodes.push(faqJsonLd(page.faq.map((f) => ({ q: f.q, a: f.text }))));
  return graph(...nodes);
}

/** Two columns on wide screens: "På denne siden" on the left, the text on the right. */
function WithToc({ toc, aside, children }: { toc: TocItem[]; aside?: React.ReactNode; children: React.ReactNode }) {
  if (toc.length < 3) return <div className="mx-auto max-w-[760px]">{children}</div>;
  return (
    <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14 xl:grid-cols-[250px_minmax(0,760px)] xl:justify-center xl:gap-16">
      <aside className="hidden lg:block">
        <div className="sticky top-28 space-y-8">
          <TocNav items={toc} />
          {aside}
        </div>
      </aside>
      <div className="min-w-0">
        <MobileToc items={toc} />
        {children}
      </div>
    </div>
  );
}

function HelpCard() {
  return (
    <div className="rounded-editorial bg-nordic-deep p-6 text-white">
      <p className="font-editorial text-xl font-semibold">Spørsmål?</p>
      <p className="mt-1.5 text-sm leading-relaxed text-white/75">Vi hjelper deg gjerne.</p>
      <div className="mt-4 space-y-2.5 border-t border-white/15 pt-4 text-sm">
        <a href={SITE.phoneHref} className="flex items-center gap-2.5 text-white/90 tabular-nums transition-colors hover:text-white">
          <Phone size={16} className="text-brand-300" />
          {SITE.phone}
        </a>
        <a href={`mailto:${SITE.email}`} className="flex items-center gap-2.5 break-all text-white/90 transition-colors hover:text-white">
          <Mail size={16} className="shrink-0 text-brand-300" />
          {SITE.email}
        </a>
      </div>
    </div>
  );
}

function InfoPage({ page }: { page: Page }) {
  const [before, after] = page.html;
  const inlineHighlights = after !== "" || before.length === 0;
  const related = resolveRelated(page.related, page.slug);
  const prose = "prose-bk prose-page";

  return (
    <>
      <JsonLd data={pageJsonLd(page)} />
      <InfoHero page={page} />

      {page.highlights.length > 0 && !inlineHighlights && (
        <Highlights items={page.highlights} title={page.highlightsTitle} variant="strip" />
      )}

      <article className="pt-16 pb-20 md:pt-20">
        <div className="container-x">
          <WithToc toc={page.toc} aside={page.kind === "legal" ? undefined : <HelpCard />}>
            {page.image && page.summary.length > 0 && <SummaryCard page={page} inline />}
            <div className={prose} dangerouslySetInnerHTML={{ __html: before }} />
            {inlineHighlights && page.highlights.length > 0 && (
              <Highlights items={page.highlights} title={page.highlightsTitle} variant="inline" />
            )}
            {after && <div className={prose} dangerouslySetInnerHTML={{ __html: after }} />}
            {page.faq.length > 0 && <Faq items={page.faq} />}
            <p className="mt-12 border-t border-nordic-border pt-6 text-sm text-nordic-muted">
              Sist oppdatert{" "}
              <time dateTime={page.updated} className="font-fmono text-xs tabular-nums">
                {formatDate(page.updated)}
              </time>
            </p>
          </WithToc>
        </div>
      </article>

      {related.length > 0 && <RelatedCards cards={related} />}
      {page.cta !== "none" && <CtaBox kind={page.cta} />}
    </>
  );
}

function PostPage({ post }: { post: Post }) {
  const more = getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  const url = abs(`/${post.slug}/`);
  const jsonLd = graph(
    {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: post.title,
      description: post.seoDescription ?? post.excerpt,
      image: abs(ogSrc(post.image)),
      datePublished: post.date,
      dateModified: post.updated,
      inLanguage: "nb-NO",
      author: post.author === "Bo Konsept AS" ? { "@id": ORG_ID } : { "@type": "Person", name: post.author },
      publisher: { "@id": ORG_ID },
      isPartOf: { "@id": WEBSITE_ID },
      mainEntityOfPage: url,
      keywords: post.tags.filter((t) => t !== "BoKonsept").join(", "),
      wordCount: post.wordCount,
    },
    breadcrumbJsonLd([
      { name: "Siste nytt", path: "/siste-nytt/" },
      { name: post.title, path: `/${post.slug}/` },
    ]),
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero title={post.title} crumbs={[{ label: "Siste nytt", href: "/siste-nytt/" }]}>
        <span className="rise eyebrow mt-6">{post.category}</span>
      </PageHero>

      <article className="pb-4">
        <div className="container-x">
          <div className="rise -mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-nordic-muted md:-mt-6">
            <span className="flex items-center gap-2">
              <UserIcon size={16} className="text-nordic-teal" />
              {post.author}
            </span>
            <span className="flex items-center gap-2">
              <Calendar size={16} className="text-nordic-teal" />
              <time dateTime={post.date} className="font-fmono text-xs tabular-nums">
                {formatDate(post.date)}
              </time>
            </span>
            <span className="flex items-center gap-2">
              <Clock size={16} className="text-nordic-teal" />
              {post.readingMinutes} min lesetid
            </span>
          </div>

          <div className="rise mt-10 overflow-hidden rounded-editorial border border-nordic-border bg-nordic-linen shadow-sm">
            <Img
              src={post.image}
              alt={post.title}
              loading="eager"
              fetchPriority="high"
              blur
              sizes="(min-width: 1200px) 1136px, 100vw"
              className="h-auto w-full"
            />
          </div>

          <div className="mt-14">
            <WithToc toc={post.toc}>
              <div className="prose-bk" dangerouslySetInnerHTML={{ __html: post.html }} />

              {post.updated.slice(0, 10) !== post.date.slice(0, 10) && (
                <p className="mt-10 text-sm text-nordic-muted">
                  Sist oppdatert{" "}
                  <time dateTime={post.updated} className="font-fmono text-xs tabular-nums">
                    {formatDate(post.updated)}
                  </time>
                </p>
              )}

              {post.tags.length > 0 && (
                <ul className="mt-14 flex flex-wrap gap-2 border-t border-nordic-border pt-8" aria-label="Stikkord">
                  {post.tags.map((t) => (
                    <li key={t} className="rounded-full border border-nordic-border bg-white px-3.5 py-1.5 text-[13px] font-medium text-nordic-deep">
                      #{t}
                    </li>
                  ))}
                </ul>
              )}

              <Link
                href="/siste-nytt/"
                className="group mt-10 inline-flex items-center gap-2 text-sm font-semibold text-nordic-teal transition-colors hover:text-nordic-deep"
              >
                <ArrowLeft size={18} className="transition-transform group-hover:-translate-x-1" />
                Siste nytt
              </Link>
            </WithToc>
          </div>
        </div>
      </article>

      <CtaBox kind="bth" />

      {more.length > 0 && (
        <section className="border-y border-nordic-border bg-nordic-linen py-16 md:py-20">
          <div className="container-x">
            <SectionHeader kicker="Siste nytt" title="Siste artikler" />
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((p, i) => (
                <PostCard key={p.slug} post={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
