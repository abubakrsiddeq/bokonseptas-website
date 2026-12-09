import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { plainText, renderArticle, type TocItem } from "@/lib/markdown";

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
  wordCount: number;
};

export type Post = PostMeta & { html: string; toc: TocItem[] };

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

function autoExcerpt(markdown: string, words = 30) {
  const firstParagraph =
    markdown
      .split(/\n{2,}/)
      .map((b) => b.trim())
      .find((b) => b && !b.startsWith("#") && !b.startsWith("!") && !b.startsWith("<")) ?? "";
  const all = plainText(firstParagraph).split(" ");
  return all.length > words ? `${all.slice(0, words).join(" ")} …` : all.join(" ");
}

function readPost(file: string): Post | null {
  const slug = file.replace(/\.md$/, "");
  const raw = readFileSync(path.join(POSTS_DIR, file), "utf8");
  const { data, content } = matter(raw);
  const fm = data as Frontmatter;
  if (fm.draft) return null;
  const words = plainText(content).split(" ").length;
  const { html, toc } = renderArticle(content);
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
    wordCount: words,
    html,
    toc,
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
    delete meta.toc;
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
