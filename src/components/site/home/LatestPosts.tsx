import Link from "next/link";
import { Img } from "@/components/Img";
import { SmartLink } from "@/components/SmartLink";
import { formatDate, getAllPosts } from "@/lib/posts";
import { delay } from "../ui";
import { btnLight, card, eyebrow, h2 } from "./styles";

export function LatestPosts() {
  const posts = getAllPosts().slice(0, 3);
  return (
    <section id="Siste-artikler" className="container-x py-20">
      <div data-reveal className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="flex flex-col gap-2">
          <span className={eyebrow}>Siste nytt</span>
          <h2 className={h2}>Siste artikler</h2>
        </div>
        <SmartLink href="/siste-nytt/" className={`${btnLight} w-fit py-2.5`}>
          Siste nytt <span aria-hidden="true">→</span>
        </SmartLink>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-3">
        {posts.map((post, i) => (
          <article
            key={post.slug}
            data-reveal
            style={delay(i)}
            className={`${card} group relative flex flex-col overflow-hidden transition duration-500 ease-out-soft hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgb(22_58_54/0.35)]`}
          >
            <div className="aspect-[16/10] overflow-hidden bg-nordic-linen">
              <Img
                src={post.image}
                alt=""
                blur
                sizes="(min-width: 768px) 380px, 100vw"
                className="size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"
              />
            </div>
            <div className="flex flex-1 flex-col gap-2.5 p-7">
              <time dateTime={post.date} className="font-fmono text-xs text-nordic-muted tabular-nums">
                {formatDate(post.date)}
              </time>
              <h3 className="font-editorial text-xl leading-snug font-semibold text-nordic-forest">
                <Link href={`/${post.slug}/`} className="after:absolute after:inset-0">
                  {post.title}
                </Link>
              </h3>
              <p className="line-clamp-3 text-sm leading-relaxed text-nordic-muted">{post.excerpt}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-nordic-forest transition-colors group-hover:text-nordic-amber">
                Les mer
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
