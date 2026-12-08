import Link from "next/link";
import { Img } from "@/components/Img";
import { ArrowRight, Calendar } from "@/components/icons";
import { formatDate, type PostMeta } from "@/lib/posts";
import { delay } from "./ui";

export function PostCard({
  post,
  index = 0,
  priority = false,
  reveal = true,
}: {
  post: PostMeta;
  index?: number;
  priority?: boolean;
  /** fade in on scroll; turn off for cards that are visible on load */
  reveal?: boolean;
}) {
  return (
    <article
      data-reveal={reveal || undefined}
      style={delay(index)}
      className="group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-ink/[0.06] transition duration-500 ease-out-soft hover:-translate-y-1.5 hover:shadow-lift"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-brand-50">
        <Img
          src={post.image}
          alt=""
          blur
          loading={priority ? "eager" : "lazy"}
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.05]"
        />
        <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-[12.5px] font-semibold text-brand-700 shadow-sm backdrop-blur">
          {post.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-2 text-[13.5px] text-ink/55">
          <Calendar size={15} />
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </p>
        <h3 className="mt-2.5 text-[1.18rem] leading-snug font-semibold text-ink transition-colors group-hover:text-brand-700">
          <Link href={`/${post.slug}/`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-[14.5px] leading-relaxed text-ink/60">{post.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[14.5px] font-semibold text-brand-700">
          Les mer
          <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
