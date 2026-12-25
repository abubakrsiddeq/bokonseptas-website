import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { PostCard } from "@/components/site/PostCard";
import { JsonLd } from "@/components/JsonLd";
import { siteOg } from "@/lib/meta";
import { getAllPosts } from "@/lib/posts";
import { breadcrumbJsonLd, graph } from "@/lib/seo";

const TITLE = "Siste nytt og fagartikler om demens";
const DESCRIPTION =
  "Artikler om demens og kognitiv svikt for pårørende og ansatte i helse- og omsorgstjenesten, med forskning, praktiske råd og nytt fra oss.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/siste-nytt/" },
  openGraph: siteOg({ title: TITLE, description: DESCRIPTION, url: "/siste-nytt/" }),
};

export default function NewsPage() {
  const posts = getAllPosts();
  return (
    <>
      <JsonLd data={graph(breadcrumbJsonLd([{ name: "Siste nytt", path: "/siste-nytt/" }]))} />
      <PageHero title="Siste nytt" intro="Bla gjennom våre nyeste innsikter" />
      <section className="pb-20 md:pb-24">
        <div className="container-x grid gap-8 border-t border-nordic-border pt-12 sm:grid-cols-2 lg:grid-cols-3 md:pt-16">
          {posts.map((post, i) => (
            <PostCard key={post.slug} post={post} index={i % 3} priority={i < 3} reveal={i >= 3} heading="h2" />
          ))}
        </div>
      </section>
    </>
  );
}
