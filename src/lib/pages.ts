import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { plainText, renderArticle, renderInline, type TocItem } from "@/lib/markdown";

// Information pages (Om oss, services, guides, legal) live in content/pages/<slug>.md.
// The file name is the URL, like blog posts: content/pages/om-oss.md → /om-oss/
const PAGES_DIR = path.join(process.cwd(), "content/pages");

export type FaqItem = { q: string; a: string };
export type Highlight = { icon: string; title: string; text: string };
export type PageKind = "page" | "about" | "service" | "article" | "legal";

type Frontmatter = {
  title: string;
  seoTitle?: string;
  description: string;
  intro?: string;
  eyebrow?: string;
  icon?: string;
  updated: string;
  kind?: PageKind;
  service?: { type: string; area: string };
  image?: string;
  imageAlt?: string;
  summary?: string[];
  highlightsTitle?: string;
  highlights?: Highlight[];
  faq?: FaqItem[];
  related?: string[];
  cta?: "contact" | "bth" | "none";
  draft?: boolean;
};

export type Page = {
  slug: string;
  title: string;
  seoTitle?: string;
  description: string;
  intro?: string;
  eyebrow: string;
  icon: string;
  updated: string;
  kind: PageKind;
  service?: Frontmatter["service"];
  image?: string;
  imageAlt: string;
  summary: { html: string; text: string }[];
  highlightsTitle?: string;
  highlights: (Highlight & { html: string })[];
  faq: (FaqItem & { html: string; text: string })[];
  related: string[];
  cta: NonNullable<Frontmatter["cta"]>;
  /** Body HTML, split where the Markdown has a [[highlights]] line (before, after) */
  html: [string, string];
  toc: TocItem[];
  readingMinutes: number;
};

const EYEBROW: Record<PageKind, string> = {
  page: "Bo Konsept AS",
  about: "Om oss",
  service: "Tjeneste",
  article: "Guide",
  legal: "Personvern",
};
const ICON: Record<PageKind, string> = { page: "spark", about: "heart", service: "shield", article: "book", legal: "lock" };

const HIGHLIGHTS_MARK = /<p>\[\[highlights\]\]<\/p>\n?/;

function readPage(file: string): Page | null {
  const slug = file.replace(/\.md$/, "");
  const { data, content } = matter(readFileSync(path.join(PAGES_DIR, file), "utf8"));
  const fm = data as Frontmatter;
  if (fm.draft) return null;
  if (!fm.title || !fm.description || !fm.updated) {
    throw new Error(`content/pages/${file}: title, description and updated are required.`);
  }
  const kind = fm.kind ?? "page";
  const { html, toc } = renderArticle(content);
  const [before, after = ""] = html.split(HIGHLIGHTS_MARK);
  // count the cards and questions too: they are read like the body
  const extra = [...(fm.highlights ?? []).map((h) => `${h.title} ${h.text}`), ...(fm.faq ?? []).map((f) => `${f.q} ${f.a}`)];
  const words = plainText([content, ...extra].join(" ")).split(" ").length;
  return {
    slug,
    title: fm.title,
    seoTitle: fm.seoTitle,
    description: fm.description,
    intro: fm.intro,
    eyebrow: fm.eyebrow ?? EYEBROW[kind],
    icon: fm.icon ?? ICON[kind],
    // YAML turns an unquoted 2026-12-09 into a Date
    updated: (fm.updated as unknown) instanceof Date ? (fm.updated as unknown as Date).toISOString().slice(0, 10) : String(fm.updated),
    kind,
    service: fm.service,
    image: fm.image,
    imageAlt: fm.imageAlt ?? "",
    summary: (fm.summary ?? []).map((s) => ({ html: renderInline(s), text: plainText(s) })),
    highlightsTitle: fm.highlightsTitle,
    highlights: (fm.highlights ?? []).map((h) => ({ ...h, html: renderInline(h.text) })),
    faq: (fm.faq ?? []).map((f) => ({ ...f, html: renderInline(f.a), text: plainText(f.a) })),
    related: fm.related ?? [],
    cta: fm.cta ?? "contact",
    html: [before, after],
    toc,
    readingMinutes: Math.max(1, Math.round(words / 200)),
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
