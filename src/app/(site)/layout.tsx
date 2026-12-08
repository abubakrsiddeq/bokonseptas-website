import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { RevealObserver } from "@/components/site/RevealObserver";
import { TawkTo } from "@/components/site/TawkTo";
import { Img } from "@/components/Img";
import { SITE } from "@/lib/site";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.tagline} - ${SITE.name}`,
    template: `%s - ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  openGraph: {
    type: "website",
    locale: "nb_NO",
    siteName: SITE.name,
    images: [{ url: "/brand/og-image.jpg", width: 1200, height: 630, alt: SITE.shortName }],
  },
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
  themeColor: "#4EB4B2",
  width: "device-width",
  initialScale: 1,
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.shortName,
  url: SITE.url,
  logo: `${SITE.url}/brand/icon-512.png`,
  email: SITE.email,
  telephone: "+47 458 07 438",
  taxID: SITE.orgNumber,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    postalCode: SITE.address.postalCode,
    addressLocality: SITE.address.city,
    addressCountry: "NO",
  },
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nb" className={poppins.variable} suppressHydrationWarning>
      <head>
        {/* Enables scroll-reveal animations only when JavaScript runs */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body>
        <a
          href="#innhold"
          className="sr-only rounded-xl bg-ink text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2.5"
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
        <TawkTo />
      </body>
    </html>
  );
}
