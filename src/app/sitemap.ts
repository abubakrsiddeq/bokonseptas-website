import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const latest = posts[0]?.updated ?? new Date().toISOString();
  const pages = [
    { path: "/", priority: 1 },
    { path: "/kontakt-oss/", priority: 0.7 },
    { path: "/siste-nytt/", priority: 0.8, lastModified: latest },
    { path: "/botrygthjemme/", priority: 0.9 },
    { path: "/botrygthjemme/hvordan-bruke-appen/", priority: 0.7 },
    { path: "/botrygthjemme-personvernerklaering/", priority: 0.5 },
  ];
  return [
    ...pages.map((p) => ({
      url: `${SITE.url}${p.path}`,
      lastModified: p.lastModified ? new Date(p.lastModified) : new Date(),
      priority: p.priority,
    })),
    ...posts.map((p) => ({
      url: `${SITE.url}/${p.slug}/`,
      lastModified: new Date(p.updated),
      priority: 0.6,
    })),
  ];
}
