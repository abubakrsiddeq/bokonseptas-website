import type { Metadata } from "next";
import { BthController, type BthMeta } from "@/components/bth/BthController";
import { BthFooter } from "@/components/bth/BthFooter";
import { BthHeader } from "@/components/bth/BthHeader";
import { HomeMain } from "@/components/bth/HomeMain";
import { APP_STORE_URL, PLAY_URL } from "@/components/bth/StoreButtons";
import { JsonLd } from "@/components/JsonLd";
import { bthOg } from "@/lib/meta";
import { abs, breadcrumbJsonLd, faqJsonLd, graph, ORG_ID } from "@/lib/seo";
import { SITE } from "@/lib/site";

const META: BthMeta = {
  no: {
    t: "Bo Trygt Hjemme – gratis trygghetsapp med GPS ved demens",
    d: "Nødvarsel, sanntidsposisjon og trygg innsjekk for eldre og personer med demens, med varsler til pårørende. Gratis i Norge, for Android og iPhone.",
  },
  en: {
    t: "Bo Trygt Hjemme – free safety app with GPS for dementia",
    d: "Emergency alerts, live location and safe check-in for older people and people with dementia, with alerts to family. Free in Norway on Android and iPhone.",
  },
};

export const metadata: Metadata = {
  title: { absolute: META.no.t },
  description: META.no.d,
  alternates: { canonical: "/botrygthjemme/" },
  openGraph: bthOg({
    title: META.no.t,
    description: "Nødknapp, sanntidsposisjon, samtaler og varsler – samlet i én enkel app for eldre og pårørende.",
    url: "/botrygthjemme/",
  }),
};

// Questions and answers from the FAQ section in HomeMain.tsx (Norwegian, the page's main language).
// Keep the wording in step with the page when either changes.
const FAQ = [
  {
    q: "Når varselet frem hvis telefonen er låst eller på lydløs?",
    a: "Ja. «Jeg trenger hjelp!» er bygget for å ringe i fullskjerm hos alle i gruppen, også når telefonen er låst, på lydløs eller appen er lukket. Slå av batterioptimalisering for appen på Android for best mulig pålitelighet.",
  },
  {
    q: "Hvem kan se posisjonen til brukeren?",
    a: "Bare medlemmene i din gruppe. Posisjonen til en demensbruker vises på Plassering-siden etter at administratorens søknad i portalen er godkjent.",
  },
  {
    q: "Hvilke telefoner støttes?",
    a: "Android 10 eller nyere via Google Play. iPhone med iOS 13 eller nyere via App Store.",
  },
  {
    q: "Må jeg registrere meg i portalen?",
    a: "Nei. Du logger inn med samme e-post og passord som i appen. Bare gruppeadministratorer har tilgang til portalen.",
  },
  {
    q: "Hvor lang tid tar det å få godkjent en demensbruker?",
    a: "Vanligvis 24–48 timer. Du kan følge statusen på søknaden i portalen når som helst.",
  },
];

const URL = abs("/botrygthjemme/");
const jsonLd = graph(
  {
    "@type": "MobileApplication",
    "@id": `${URL}#app`,
    name: "Bo Trygt Hjemme",
    url: URL,
    description: META.no.d,
    image: abs("/brand/bth-og-image.jpg"),
    operatingSystem: "Android 10+, iOS 13+",
    applicationCategory: "HealthApplication",
    inLanguage: ["nb", "en"],
    installUrl: [PLAY_URL, APP_STORE_URL],
    sameAs: [PLAY_URL, APP_STORE_URL],
    // Free for everyone in Norway
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "NOK",
      availability: "https://schema.org/InStock",
      eligibleRegion: { "@type": "Country", name: "NO" },
    },
    publisher: { "@type": "Organization", "@id": ORG_ID, name: "Bo Konsept AS", url: SITE.url, email: SITE.email },
    creator: { "@type": "Organization", name: "BKR Tech Solutions", url: "https://bkrtechsolutions.com.pk" },
  },
  {
    "@type": "WebPage",
    "@id": `${URL}#webpage`,
    url: URL,
    name: META.no.t,
    description: META.no.d,
    inLanguage: "nb-NO",
    about: { "@id": `${URL}#app` },
  },
  breadcrumbJsonLd([{ name: "Bo Trygt Hjemme", path: "/botrygthjemme/" }]),
  faqJsonLd(FAQ),
);

export default function BoTrygtHjemmePage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <BthHeader />
      <HomeMain />
      <BthFooter />
      <BthController meta={META} />
    </>
  );
}
