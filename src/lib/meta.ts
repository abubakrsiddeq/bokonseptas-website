import type { Metadata } from "next";
import { SITE } from "@/lib/site";

// A page's `openGraph` replaces the layout's `openGraph` as a whole in Next.js,
// so every page that sets one must repeat the shared fields (share image,
// site name, locale). These helpers do that.

type OpenGraph = NonNullable<Metadata["openGraph"]>;

const SITE_OG = {
  type: "website",
  locale: "nb_NO",
  siteName: SITE.shortName,
  images: [{ url: "/brand/og-image.jpg", width: 1200, height: 630, alt: SITE.shortName }],
} as const;

const BTH_OG = {
  type: "website",
  locale: "nb_NO",
  alternateLocale: ["en_GB"],
  siteName: "Bo Trygt Hjemme",
  images: [{ url: "/brand/bth-og-image.jpg", width: 1200, height: 630, alt: "Bo Trygt Hjemme" }],
} as const;

/** Open Graph for main-site pages: the shared defaults plus the page's own fields. */
export const siteOg = (og: OpenGraph = {}) => ({ ...SITE_OG, ...og }) as OpenGraph;

/** Open Graph for the Bo Trygt Hjemme pages. */
export const bthOg = (og: OpenGraph = {}) => ({ ...BTH_OG, ...og }) as OpenGraph;

const SUFFIX = ` | ${SITE.shortName}`;

/**
 * Page title for the "%s | Bo Konsept AS" template. A title that would pass
 * ~60 characters with the suffix is used on its own, so Google does not cut
 * off its keywords (Google shows the site name separately anyway).
 */
export const pageTitle = (title: string): Metadata["title"] =>
  title.length + SUFFIX.length > 60 ? { absolute: title } : title;
