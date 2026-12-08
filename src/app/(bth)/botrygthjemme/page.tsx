import type { Metadata } from "next";
import { BthController, type BthMeta } from "@/components/bth/BthController";
import { BthFooter } from "@/components/bth/BthFooter";
import { BthHeader } from "@/components/bth/BthHeader";
import { HomeMain } from "@/components/bth/HomeMain";
import { APP_STORE_URL, PLAY_URL } from "@/components/bth/StoreButtons";
import { SITE } from "@/lib/site";

const META: BthMeta = {
  no: {
    t: "Bo Trygt Hjemme – Trygghet i hverdagen",
    d: "Bo Trygt Hjemme gir eldre og personer med kognitiv svikt trygghet hjemme – med nødknapp, sanntidsposisjon, samtaler og varsler til pårørende.",
  },
  en: {
    t: "Bo Trygt Hjemme – Safety in everyday life",
    d: "Bo Trygt Hjemme helps seniors and people with cognitive impairment live safely at home – with an emergency button, live location, calls and alerts for family.",
  },
};

export const metadata: Metadata = {
  title: { absolute: META.no.t },
  description: META.no.d,
  alternates: { canonical: "/botrygthjemme/" },
  openGraph: {
    title: META.no.t,
    description: "Nødknapp, sanntidsposisjon, samtaler og varsler – samlet i én enkel app for eldre og pårørende.",
    url: "/botrygthjemme/",
  },
};

const appJsonLd = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: "Bo Trygt Hjemme",
  operatingSystem: "Android 10+, iOS 13+",
  applicationCategory: "HealthApplication",
  inLanguage: ["nb", "en"],
  installUrl: [PLAY_URL, APP_STORE_URL],
  publisher: { "@type": "Organization", name: "Bo Konsept AS", url: SITE.url, email: SITE.email },
  creator: { "@type": "Organization", name: "BKR Tech Solutions", url: "https://bkrtechsolutions.com.pk" },
};

export default function BoTrygtHjemmePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }} />
      <BthHeader />
      <HomeMain />
      <BthFooter />
      <BthController meta={META} />
    </>
  );
}
