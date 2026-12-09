import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { plainText, renderInline, renderMarkdown } from "@/lib/markdown";

// Information pages (Om oss, services, guides, legal) live in content/pages/<slug>.md.
// The file name is the URL, like blog posts: content/pages/om-oss.md → /om-oss/
const PAGES_DIR = path.join(process.cwd(), "content/pages");

export type FaqItem = { q: string; a: string };

type Frontmatter = {
  title: string;
  seoTitle?: string;
  description: string;
  intro?: string;
  updated: string;
  kind?: "page" | "about" | "service" | "article" | "legal";
  service?: { type: string; area: string };
  image?: string;
  imageAlt?: string;
  faq?: FaqItem[];
  cta?: "contact" | "bth" | "none";
  draft?: boolean;
};

export type Page = {
  slug: string;
  title: string;
  seoTitle?: string;
  description: string;
  intro?: string;
  updated: string;
  kind: NonNullable<Frontmatter["kind"]>;
  service?: Frontmatter["service"];
  image?: string;
  imageAlt: string;
  faq: (FaqItem & { html: string; text: string })[];
  cta: NonNullable<Frontmatter["cta"]>;
  html: string;
};

function readPage(file: string): Page | null {
  const slug = file.replace(/\.md$/, "");
  const { data, content } = matter(readFileSync(path.join(PAGES_DIR, file), "utf8"));
  const fm = data as Frontmatter;
  if (fm.draft) return null;
  if (!fm.title || !fm.description || !fm.updated) {
    throw new Error(`content/pages/${file}: title, description and updated are required.`);
  }
  return {
    slug,
    title: fm.title,
    seoTitle: fm.seoTitle,
    description: fm.description,
    intro: fm.intro,
    // YAML turns an unquoted 2026-12-09 into a Date
    updated: (fm.updated as unknown) instanceof Date ? (fm.updated as unknown as Date).toISOString().slice(0, 10) : String(fm.updated),
    kind: fm.kind ?? "page",
    service: fm.service,
    image: fm.image,
    imageAlt: fm.imageAlt ?? "",
    faq: (fm.faq ?? []).map((f) => ({ ...f, html: renderInline(f.a), text: plainText(f.a) })),
    cta: fm.cta ?? "contact",
    html: renderMarkdown(content),
  };
}

let cache: Page[] | null = null;

export function getAllPages(): Page[] {
  if (cache && process.env.NODE_ENV === "production") return cache;
  cache = existsSync(PAGES_DIR)
    ? readdirSync(PAGES_DIR)
        .filter((f) => f.endsWith(".md"))
        .map(readPage)
        .filter((p): p is Page => p !== null)
    : [];
  return cache;
}

export function getPage(slug: string): Page | undefined {
  return getAllPages().find((p) => p.slug === slug);
}
