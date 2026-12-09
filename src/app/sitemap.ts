import type { MetadataRoute } from "next";
import { getAllPages } from "@/lib/pages";
import { getAllPosts } from "@/lib/posts";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

// Date each page last changed in a way that matters to readers. Update the date
// when you change a page's text, so Google can trust these dates.
// (Pages in content/pages and blog posts use their own "updated" field.)
const FIXED_PAGES: { path: string; updated: string }[] = [
  { path: "/", updated: "2026-12-09" },
  { path: "/kontakt-oss/", updated: "2026-12-09" },
  { path: "/botrygthjemme/", updated: "2026-12-09" },
  { path: "/botrygthjemme/hvordan-bruke-appen/", updated: "2026-12-09" },
  { path: "/botrygthjemme-personvernerklaering/", updated: "2026-04-22" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const latestPost = posts.reduce((d, p) => (p.updated > d ? p.updated : d), "2000-01-01");
  return [
    ...FIXED_PAGES.map((p) => ({ url: `${SITE.url}${p.path}`, lastModified: new Date(p.updated) })),
    { url: `${SITE.url}/siste-nytt/`, lastModified: new Date(latestPost) },
    ...getAllPages().map((p) => ({ url: `${SITE.url}/${p.slug}/`, lastModified: new Date(p.updated) })),
    ...posts.map((p) => ({ url: `${SITE.url}/${p.slug}/`, lastModified: new Date(p.updated) })),
  ];
}
