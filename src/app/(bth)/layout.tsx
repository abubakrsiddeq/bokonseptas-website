import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Lexend } from "next/font/google";
import { SITE } from "@/lib/site";
import "./bth.css";

// Root layout for the Bo Trygt Hjemme microsite (its own look, fonts and CSS, separate from the main site).

const lexend = Lexend({ subsets: ["latin"], display: "swap", variable: "--font-lexend" });
const serif = Instrument_Serif({
  weight: "400",
  style: "italic",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  applicationName: "Bo Trygt Hjemme",
  openGraph: {
    type: "website",
    siteName: "Bo Trygt Hjemme",
    locale: "nb_NO",
    alternateLocale: ["en_GB"],
    images: [{ url: "/brand/bth-og-image.jpg", width: 1200, height: 630, alt: "Bo Trygt Hjemme" }],
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/brand/bth-icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/bth-icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/brand/bth-apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#058B8C",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Runs before first paint: picks the language (?lang= → saved choice → Norwegian) so the page never flashes
// the wrong language, and turns on the JS-only animations.
const BOOT = `(function(){var d=document.documentElement,l='no';d.classList.add('js');try{var q=new URLSearchParams(location.search).get('lang');var s=localStorage.getItem('bth-lang');l=(q==='en'||q==='no')?q:(s==='en'||s==='no')?s:'no';}catch(e){}d.lang=l;})();`;

export default function BthLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="no" className={`${lexend.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <link rel="preload" href="/fonts/bth-icons.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <div className="progress" aria-hidden="true" />
        <a className="skip" href="#main">
          <span data-l="no">Hopp til innhold</span>
          <span data-l="en">Skip to content</span>
        </a>
        {children}
        <button className="to-top" type="button" aria-label="Til toppen" data-aria-no="Til toppen" data-aria-en="Back to top">
          <span className="ms">arrow_upward</span>
        </button>
      </body>
    </html>
  );
}
