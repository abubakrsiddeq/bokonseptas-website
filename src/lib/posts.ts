import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";
import { getImage, srcSet, webpSrc } from "@/lib/images";

// Blog posts live in content/posts/<slug>.md — the file name is the URL:
// content/posts/hva-er-delirium.md  →  https://bokonseptas.no/hva-er-delirium/
const POSTS_DIR = path.join(process.cwd(), "content/posts");

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  updated: string;
  author: string;
  category: string;
  tags: string[];
  image: string;
  excerpt: string;
  seoTitle?: string;
  seoDescription?: string;
  readingMinutes: number;
};

export type Post = PostMeta & { html: string };

type Frontmatter = {
  title: string;
  date: string;
  updated?: string;
  author?: string;
  category?: string;
  tags?: string[];
  image: string;
  excerpt?: string;
  seoTitle?: string;
  seoDescription?: string;
  draft?: boolean;
};

const marked = new Marked({ gfm: true });

function plainText(markdown: string) {
  return markdown
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)]\([^)]*\)/g, "$1")
    .replace(/[#*_>`\\-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function autoExcerpt(markdown: string, words = 30) {
  const firstParagraph =
    markdown
      .split(/\n{2,}/)
      .map((b) => b.trim())
      .find((b) => b && !b.startsWith("#") && !b.startsWith("!") && !b.startsWith("<")) ?? "";
  const all = plainText(firstParagraph).split(" ");
  return all.length > words ? `${all.slice(0, words).join(" ")} …` : all.join(" ");
}

// Turn every local image into a responsive, lazy-loaded WebP image and open
// external links in a new tab.
function enhanceHtml(html: string) {
  html = html.replace(/<img\s([^>]*?)\/?>/g, (tag, attrs: string) => {
    const src = /src="([^"]+)"/.exec(attrs)?.[1];
    if (!src?.startsWith("/img/")) return tag;
    const alt = /alt="([^"]*)"/.exec(attrs)?.[1] ?? "";
    const fixedWidth = /width="(\d+)"/.exec(attrs)?.[1];
    const { width, height } = getImage(src);
    if (fixedWidth) {
      const w = Number(fixedWidth);
      const h = Math.round((height / width) * w);
      return `<img src="${webpSrc(src, 256)}" alt="${alt}" width="${w}" height="${h}" style="width:${w}px" loading="lazy" decoding="async" class="inline-img" />`;
    }
    return `<img src="${webpSrc(src, 1200)}" srcset="${srcSet(src)}" sizes="(min-width: 860px) 760px, 100vw" alt="${alt}" width="${width}" height="${height}" loading="lazy" decoding="async" />`;
  });
  html = html.replace(/<a href="(https?:\/\/[^"]+)"/g, (tag, href: string) =>
    /^https?:\/\/(www\.)?bokonseptas\.no/.test(href)
      ? tag
      : `<a href="${href}" target="_blank" rel="noopener noreferrer"`,
  );
  return html;
}

function readPost(file: string): Post | null {
  const slug = file.replace(/\.md$/, "");
  const raw = readFileSync(path.join(POSTS_DIR, file), "utf8");
  const { data, content } = matter(raw);
  const fm = data as Frontmatter;
  if (fm.draft) return null;
  const words = plainText(content).split(" ").length;
  return {
    slug,
    title: fm.title,
    date: fm.date,
    updated: fm.updated ?? fm.date,
    author: fm.author ?? "Bo Konsept AS",
    category: fm.category ?? "BoKonsept",
    tags: fm.tags ?? [],
    image: fm.image,
    excerpt: fm.excerpt ?? autoExcerpt(content),
    seoTitle: fm.seoTitle,
    seoDescription: fm.seoDescription,
    readingMinutes: Math.max(1, Math.round(words / 200)),
    html: enhanceHtml(marked.parse(content, { async: false })),
  };
}

let cache: Post[] | null = null;

function loadAll(): Post[] {
  if (cache && process.env.NODE_ENV === "production") return cache;
  cache = readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md"))
    .map(readPost)
    .filter((p): p is Post => p !== null)
    .sort((a, b) => b.date.localeCompare(a.date));
  return cache;
}

export function getAllPosts(): PostMeta[] {
  return loadAll().map((p) => {
    const meta: Partial<Post> = { ...p };
    delete meta.html;
    return meta as PostMeta;
  });
}

export function getPost(slug: string): Post | undefined {
  return loadAll().find((p) => p.slug === slug);
}

export function formatDate(iso: string) {
  const d = new Date(iso);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd}.${mm}.${d.getFullYear()}`;
}
