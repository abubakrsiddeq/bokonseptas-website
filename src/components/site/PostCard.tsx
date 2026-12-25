import Link from "next/link";
import { Img } from "@/components/Img";
import { formatDate, type PostMeta } from "@/lib/posts";
import { delay } from "./ui";

export function PostCard({
  post,
  index = 0,
  priority = false,
  reveal = true,
  heading: Heading = "h3",
}: {
  post: PostMeta;
  index?: number;
  priority?: boolean;
  /** fade in on scroll; turn off for cards that are visible on load */
  reveal?: boolean;
  /** h2 where the cards sit straight under the page's h1 */
  heading?: "h2" | "h3";
}) {
  return (
    <article
      data-reveal={reveal || undefined}
      style={delay(index)}
      className="card card-hover group relative flex flex-col overflow-hidden"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-nordic-linen">
        <Img
          src={post.image}
          alt=""
          blur
          loading={priority ? "eager" : "lazy"}
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"
        />
        <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-nordic-deep backdrop-blur">
          {post.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-7">
        <time dateTime={post.date} className="font-fmono text-xs text-nordic-muted tabular-nums">
          {formatDate(post.date)}
        </time>
        <Heading className="font-editorial text-xl leading-snug font-semibold text-nordic-deep">
          <Link href={`/${post.slug}/`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </Heading>
        <p className="line-clamp-3 text-sm leading-relaxed text-nordic-muted">{post.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-nordic-deep transition-colors group-hover:text-nordic-teal">
          Les mer
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </span>
      </div>
    </article>
  );
}
