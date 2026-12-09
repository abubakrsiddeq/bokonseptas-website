import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Img } from "@/components/Img";
import { JsonLd } from "@/components/JsonLd";
import { ArrowLeft, Calendar, Clock, UserIcon } from "@/components/icons";
import { CtaBox } from "@/components/site/CtaBox";
import { Faq } from "@/components/site/Faq";
import { PageHero } from "@/components/site/PageHero";
import { PostCard } from "@/components/site/PostCard";
import { ogSrc } from "@/lib/images";
import { pageTitle, siteOg } from "@/lib/meta";
import { getAllPages, getPage, type Page } from "@/lib/pages";
import { formatDate, getAllPosts, getPost, type Post } from "@/lib/posts";
import { abs, breadcrumbJsonLd, faqJsonLd, graph, ORG_ID, WEBSITE_ID } from "@/lib/seo";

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

function InfoPage({ page }: { page: Page }) {
  return (
    <>
      <JsonLd data={pageJsonLd(page)} />
      <PageHero title={page.title} intro={page.intro} />

      <article className={page.cta === "none" ? "pb-24" : "pb-4"}>
        <div className="container-x">
          {page.image && (
            <div className="rise mt-2 overflow-hidden rounded-[2rem] bg-brand-50 shadow-lift">
              <Img
                src={page.image}
                alt={page.imageAlt}
                loading="eager"
                fetchPriority="high"
                blur
                sizes="(min-width: 1200px) 1136px, 100vw"
                className="h-auto max-h-[520px] w-full object-cover object-[center_30%]"
              />
            </div>
          )}
          <div className="mx-auto mt-12 max-w-[760px]">
            <div className="prose-bk" dangerouslySetInnerHTML={{ __html: page.html }} />
            {page.faq.length > 0 && <Faq items={page.faq} />}
            <p className="mt-12 border-t border-ink/10 pt-6 text-[14px] text-ink/55">
              Sist oppdatert <time dateTime={page.updated}>{formatDate(page.updated)}</time>
            </p>
          </div>
        </div>
      </article>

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
        <span className="rise mt-6 inline-flex rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-brand-700 shadow-sm ring-1 ring-brand/20">
          {post.category}
        </span>
      </PageHero>

      <article className="pb-4">
        <div className="container-x">
          <div className="rise -mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14.5px] text-ink/60 md:-mt-8">
            <span className="flex items-center gap-2">
              <UserIcon size={17} className="text-brand" />
              {post.author}
            </span>
            <span className="flex items-center gap-2">
              <Calendar size={17} className="text-brand" />
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </span>
            <span className="flex items-center gap-2">
              <Clock size={17} className="text-brand" />
              {post.readingMinutes} min lesetid
            </span>
          </div>

          <div className="rise mt-10 overflow-hidden rounded-[2rem] bg-brand-50 shadow-lift">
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

          <div className="mx-auto mt-14 max-w-[760px]">
            <div className="prose-bk" dangerouslySetInnerHTML={{ __html: post.html }} />

            {post.updated.slice(0, 10) !== post.date.slice(0, 10) && (
              <p className="mt-10 text-[14px] text-ink/55">
                Sist oppdatert <time dateTime={post.updated}>{formatDate(post.updated)}</time>
              </p>
            )}

            {post.tags.length > 0 && (
              <ul className="mt-14 flex flex-wrap gap-2 border-t border-ink/10 pt-8" aria-label="Stikkord">
                {post.tags.map((t) => (
                  <li key={t} className="rounded-full bg-brand-50 px-3.5 py-1.5 text-[13.5px] font-medium text-brand-700">
                    #{t}
                  </li>
                ))}
              </ul>
            )}

            <Link
              href="/siste-nytt/"
              className="group mt-10 inline-flex items-center gap-2 font-semibold text-brand-700"
            >
              <ArrowLeft size={18} className="transition-transform group-hover:-translate-x-1" />
              Siste nytt
            </Link>
          </div>
        </div>
      </article>

      <CtaBox kind="bth" />

      {more.length > 0 && (
        <section className="bg-cream py-20 md:py-24">
          <div className="container-x">
            <h2 data-reveal className="section-title">
              Siste artikler
            </h2>
            <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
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
