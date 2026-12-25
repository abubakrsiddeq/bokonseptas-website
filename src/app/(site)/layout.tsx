import type { Metadata, Viewport } from "next";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { RevealObserver } from "@/components/site/RevealObserver";
import { TawkTo } from "@/components/site/TawkTo";
import { Analytics } from "@/components/site/Analytics";
import { CookieBanner } from "@/components/site/CookieBanner";
import { editorialFonts } from "@/components/site/fonts";
import { Img } from "@/components/Img";
import { JsonLd } from "@/components/JsonLd";
import { siteOg } from "@/lib/meta";
import { graph, organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { CONSENT_BOOT } from "@/lib/consent-shared";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.shortName,
    template: `%s | ${SITE.shortName}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  openGraph: siteOg(),
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/brand/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/brand/apple-touch-icon.png",
  },
  alternates: {
    types: { "application/rss+xml": [{ url: "/rss.xml", title: `${SITE.name} – Siste nytt` }] },
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF9F6",
  width: "device-width",
  initialScale: 1,
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nb" className={editorialFonts} suppressHydrationWarning>
      <head>
        {/* Enables scroll-reveal animations only when JavaScript runs, and hides the
            cookie banner before first paint when a choice is already saved */}
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add('js');${CONSENT_BOOT}` }} />
        <JsonLd data={graph(organizationJsonLd(), websiteJsonLd())} />
      </head>
      <body>
        <a
          href="#innhold"
          className="sr-only rounded-xl bg-nordic-deep text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2.5"
        >
          Hopp til innhold
        </a>
        <Header
          logo={
            <Img
              src="/img/site/logo.png"
              alt="Bo Konsept AS – Aksjeselskap"
              loading="eager"
              sizes="160px"
              className="h-[46px] w-auto md:h-[52px]"
            />
          }
        />
        <main id="innhold">{children}</main>
        <Footer />
        <RevealObserver />
        <Analytics />
        <TawkTo />
        <CookieBanner />
      </body>
    </html>
  );
}
