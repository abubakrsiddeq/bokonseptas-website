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

export function renderMarkdown(markdown: string) {
  return enhanceHtml(marked.parse(markdown, { async: false }));
}

/** One line of Markdown (links, bold) without a surrounding <p>, e.g. an FAQ answer. */
export function renderInline(markdown: string) {
  return enhanceHtml(marked.parseInline(markdown, { async: false }));
}
