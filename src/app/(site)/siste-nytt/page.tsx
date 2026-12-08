import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { PostCard } from "@/components/site/PostCard";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Siste nytt",
  description: "Bla gjennom våre nyeste innsikter om kognitiv svikt, demens og omsorg.",
  alternates: { canonical: "/siste-nytt/" },
};

export default function NewsPage() {
  const posts = getAllPosts();
  return (
    <>
      <PageHero title="Siste nytt" intro="Bla gjennom våre nyeste innsikter" />
      <section className="py-20 md:py-24">
        <div className="container-x grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <PostCard key={post.slug} post={post} index={i % 3} priority={i < 3} reveal={i >= 3} />
          ))}
        </div>
      </section>
    </>
  );
}
