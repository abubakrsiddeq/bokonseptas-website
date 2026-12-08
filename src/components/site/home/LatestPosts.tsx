import { ArrowRight } from "@/components/icons";
import { SmartLink } from "@/components/SmartLink";
import { getAllPosts } from "@/lib/posts";
import { PostCard } from "../PostCard";

export function LatestPosts() {
  const posts = getAllPosts().slice(0, 3);
  return (
    <section id="Siste-artikler" className="relative bg-cream py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div data-reveal className="max-w-2xl">
            <span className="eyebrow mb-4 bg-white">Siste nytt</span>
            <h2 className="section-title">Siste artikler</h2>
            <p className="mt-4 text-[17px]">Bla gjennom våre nyeste innsikter</p>
          </div>
          <SmartLink data-reveal href="/siste-nytt/" className="btn btn-light shrink-0">
            Siste nytt
            <ArrowRight size={18} />
          </SmartLink>
        </div>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <PostCard key={post.slug} post={post} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
