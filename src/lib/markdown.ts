// Markdown → HTML for blog posts (content/posts) and pages (content/pages).
import { Marked } from "marked";
import { getImage, srcSet, webpSrc } from "@/lib/images";

const marked = new Marked({ gfm: true });

export function plainText(markdown: string) {
  return markdown
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)]\([^)]*\)/g, "$1")
    .replace(/[#*_>`\\-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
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

export type TocItem = { id: string; text: string };

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/æ/g, "ae")
    .replace(/ø/g, "o")
    .replace(/å/g, "a")
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const decode = (html: string) =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();

/** Gives every <h2> an id (for links and the "on this page" menu) and lists them. */
function addHeadingIds(html: string) {
  const toc: TocItem[] = [];
  const used = new Set<string>();
  const out = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_, inner: string) => {
    const text = decode(inner).replace(/:$/, "");
    let id = slugify(text) || "seksjon";
    for (let n = 2; used.has(id); n++) id = `${slugify(text)}-${n}`;
    used.add(id);
    toc.push({ id, text });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { html: out, toc };
}

export function renderMarkdown(markdown: string) {
  return enhanceHtml(marked.parse(markdown, { async: false }));
}

/** Markdown → HTML with heading ids, plus the list of headings. */
export function renderArticle(markdown: string) {
  return addHeadingIds(renderMarkdown(markdown));
}

/** One line of Markdown (links, bold) without a surrounding <p>, e.g. an FAQ answer. */
export function renderInline(markdown: string) {
  return enhanceHtml(marked.parseInline(markdown, { async: false }));
}
