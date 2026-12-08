import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Img } from "@/components/Img";
import { ArrowLeft, Calendar, Clock, UserIcon } from "@/components/icons";
import { PageHero } from "@/components/site/PageHero";
import { PostCard } from "@/components/site/PostCard";
import { formatDate, getAllPosts, getPost } from "@/lib/posts";
import { webpSrc } from "@/lib/images";
import { SITE } from "@/lib/site";

// Every post is pre-rendered at build time; unknown slugs become the 404 page.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const description = post.seoDescription ?? post.excerpt;
  return {
    title: post.seoTitle ?? post.title,
    description,
    alternates: { canonical: `/${post.slug}/` },
    openGraph: {
      type: "article",
      title: post.seoTitle ?? post.title,
      description,
      url: `/${post.slug}/`,
      publishedTime: post.date,
      modifiedTime: post.updated,
      authors: [post.author],
      tags: post.tags,
      images: [{ url: webpSrc(post.image, 1200), width: 1200, height: 675 }],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const more = getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription ?? post.excerpt,
    image: `${SITE.url}${webpSrc(post.image, 1200)}`,
    datePublished: post.date,
    dateModified: post.updated,
    author: { "@type": "Organization", name: post.author, url: SITE.url },
    publisher: { "@type": "Organization", name: SITE.shortName, url: SITE.url },
    mainEntityOfPage: `${SITE.url}/${post.slug}/`,
    keywords: post.tags.join(", "),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero title={post.title} crumbs={[{ label: "Siste nytt", href: "/siste-nytt/" }]}>
        <span className="rise mt-6 inline-flex rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-brand-700 shadow-sm ring-1 ring-brand/20">
          {post.category}
        </span>
      </PageHero>

      <article className="pb-24">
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
