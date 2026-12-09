import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/site/ContactForm";
import { ArrowRight, ChevronRight, Compass, External, List, Lock, Mail, MapPin, Phone } from "@/components/icons";
import { SmartLink } from "@/components/SmartLink";
import { delay } from "@/components/site/ui";
import { RelatedCards } from "@/components/site/page/RelatedCards";
import { JsonLd } from "@/components/JsonLd";
import { siteOg } from "@/lib/meta";
import { resolveRelated } from "@/lib/related";
import { abs, breadcrumbJsonLd, graph, ORG_ID, WEBSITE_ID } from "@/lib/seo";
import { SITE } from "@/lib/site";

const DESCRIPTION =
  "Ring 458 07 438 eller send e-post til post@bokonseptas.no. Bo Konsept AS, Kristian Bogneruds vei 43, 0956 Oslo.";

export const metadata: Metadata = {
  title: "Kontakt oss",
  description: DESCRIPTION,
  alternates: { canonical: "/kontakt-oss/" },
  openGraph: siteOg({ title: "Kontakt Bo Konsept AS", description: DESCRIPTION, url: "/kontakt-oss/" }),
};

const MAP_QUERY = encodeURIComponent(`${SITE.address.street}, ${SITE.address.postalCode} ${SITE.address.city}`);
const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`;

const INFO = [
  { icon: <Mail size={24} />, title: "Kontor e-post", text: SITE.email, href: `mailto:${SITE.email}`, action: "Send e-post" },
  { icon: <Phone size={24} />, title: "Kontortelefon", text: SITE.phone, href: SITE.phoneHref, action: "Ring oss" },
  {
    icon: <MapPin size={24} />,
    title: "Kontoradresse",
    text: `${SITE.address.street},\n${SITE.address.postalCode} ${SITE.address.city}, ${SITE.address.country}`,
    href: MAP_URL,
    action: "Vis i kart",
  },
];

function contactJsonLd() {
  return {
    "@type": "ContactPage",
    "@id": abs("/kontakt-oss/#webpage"),
    url: abs("/kontakt-oss/"),
    name: "Kontakt Bo Konsept AS",
    description: DESCRIPTION,
    inLanguage: "nb-NO",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    mainEntity: { "@id": ORG_ID },
  };
}

export default function ContactPage() {
  const services = resolveRelated(["botrygthjemme", "for-kommuner", "boligtilpasning", "kompetanseportalen"], "kontakt-oss");

  return (
    <>
      <JsonLd data={graph(contactJsonLd(), breadcrumbJsonLd([{ name: "Kontakt oss", path: "/kontakt-oss/" }]))} />

      <section className="relative isolate overflow-hidden bg-cream pt-32 pb-28 md:pt-40 md:pb-36">
        <div aria-hidden="true" className="absolute -top-40 right-[-10%] -z-10 size-[620px] rounded-full bg-[radial-gradient(circle_at_center,rgb(78_180_178/0.22),transparent_65%)]" />
        <div aria-hidden="true" className="absolute bottom-[-45%] left-[-8%] -z-10 size-[460px] rounded-full bg-[radial-gradient(circle_at_center,rgb(255_182_163/0.22),transparent_65%)]" />
        <div className="container-x">
          <nav aria-label="Brødsmuler" className="rise">
            <ol className="flex flex-wrap items-center gap-1.5 text-[14px] text-ink/55">
              <li>
                <Link href="/" className="transition-colors hover:text-ink">
                  Hjem
                </Link>
              </li>
              <li className="flex items-center gap-1.5">
                <ChevronRight size={14} />
                <span aria-current="page" className="text-ink/80">
                  Kontakt oss
                </span>
              </li>
            </ol>
          </nav>
          <span style={delay(1)} className="rise eyebrow mt-6 bg-white">
            <Phone size={15} className="text-brand-600" />
            Kontakt
          </span>
          <h1
            style={delay(1)}
            className="rise mt-5 text-[clamp(2.1rem,1.3rem+3vw,3.5rem)] leading-[1.08] font-semibold tracking-tight text-ink"
          >
            Kontakt oss
          </h1>
          <p style={delay(2)} className="rise mt-5 max-w-2xl text-[clamp(1.05rem,1rem+0.3vw,1.2rem)] leading-relaxed text-ink-soft">
            Har du spørsmål om tjenestene våre, appen Bo Trygt Hjemme eller et samarbeid? Ring oss, send en e-post eller bruk
            skjemaet nedenfor.
          </p>
        </div>
      </section>

      {/* Ways to reach us, overlapping the bottom of the hero */}
      <section aria-label="Kontaktinformasjon" className="relative z-10 -mt-16 md:-mt-20">
        <ul className="container-x grid gap-4 md:grid-cols-3 md:gap-5">
          {INFO.map((item, i) => (
            <li key={item.title}>
              <a
                href={item.href}
                {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                style={delay(i + 2)}
                className="rise group flex h-full items-start gap-4 rounded-3xl bg-white p-6 shadow-lift ring-1 ring-ink/[0.06] transition duration-500 ease-out-soft hover:-translate-y-1.5 md:flex-col md:p-7"
              >
                <span className="grid size-13 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand to-[#6bd6d4] text-white shadow-glow transition-transform duration-500 ease-out-soft group-hover:scale-105 group-hover:-rotate-3">
                  {item.icon}
                </span>
                <span className="flex min-w-0 flex-1 flex-col md:w-full">
                  <span className="block text-[14px] font-medium text-ink/55">{item.title}</span>
                  <span className="mt-1 block text-[1.1rem] leading-snug font-semibold break-words whitespace-pre-line text-ink">
                    {item.text}
                  </span>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-brand-700 md:mt-auto md:pt-4">
                    {item.action}
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="pt-14 pb-20 md:pt-20 md:pb-24">
        <div className="container-x grid items-start gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-10">
          <div
            data-reveal
            className="relative overflow-hidden rounded-[2rem] bg-white p-7 shadow-lift ring-1 ring-ink/[0.06] md:p-11"
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-brand via-[#6bd6d4] to-accent" />
            <div aria-hidden="true" className="absolute -top-24 -right-24 size-64 rounded-full bg-brand-50 blur-2xl" />
            <h2 className="relative text-[clamp(1.8rem,1.3rem+1.6vw,2.4rem)] font-semibold text-ink">Ta kontakt!</h2>
            <p className="relative mt-3 max-w-lg text-[16px] text-[#5d7183]">
              Har du et spørsmål eller trenger støtte? Ta kontakt, så kommer vi tilbake til deg snart.
            </p>
            <div className="relative mt-8">
              <ContactForm />
            </div>
            <p className="relative mt-8 flex items-start gap-2.5 border-t border-ink/[0.07] pt-6 text-[14px] leading-relaxed text-ink/60">
              <Lock size={16} className="mt-0.5 shrink-0 text-brand-600" />
              <span>
                Opplysningene du sender, brukes til å svare deg. Les mer i{" "}
                <SmartLink href="/personvern/" className="font-medium text-brand-700 underline decoration-brand/30 underline-offset-4 hover:decoration-brand">
                  personvernerklæringen
                </SmartLink>
                .
              </span>
            </p>
          </div>

          <aside className="grid gap-5 lg:sticky lg:top-28">
            <div data-reveal className="overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-ink/[0.06]">
              <iframe
                title={`Kart: ${SITE.address.street}, ${SITE.address.city}`}
                src={`https://maps.google.com/maps?q=${MAP_QUERY}&t=m&z=14&output=embed&iwloc=near`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-72 w-full border-0 grayscale-[0.2] lg:h-80"
              />
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 p-5">
                <div className="text-[14px] leading-relaxed">
                  <p className="font-semibold text-ink">{SITE.shortName}</p>
                  <p className="text-ink/60">Org.nr. {SITE.orgNumber}</p>
                </div>
                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-[14px] font-semibold text-brand-700 ring-1 ring-brand/15 transition-colors hover:bg-brand hover:text-white"
                >
                  <Compass size={16} />
                  Veibeskrivelse
                  <External size={14} />
                </a>
              </div>
            </div>

            <div data-reveal style={delay(1)} className="rounded-3xl bg-ink p-6 text-white shadow-lift md:p-7">
              <span className="grid size-11 place-items-center rounded-2xl bg-white/10 text-brand-300">
                <List size={20} />
              </span>
              <p className="mt-4 font-semibold">Trenger du hjelp med appen?</p>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-white/70">
                Brukerveiledningen for Bo Trygt Hjemme viser hele oppsettet steg for steg.
              </p>
              <SmartLink
                href="/botrygthjemme/hvordan-bruke-appen/"
                className="mt-4 inline-flex items-center gap-2 text-[14.5px] font-semibold text-brand-300 transition-colors hover:text-white"
              >
                Til brukerveiledningen
                <ArrowRight size={16} />
              </SmartLink>
            </div>
          </aside>
        </div>
      </section>

      <RelatedCards cards={services} eyebrow="Våre tjenester" title="Hva kan vi hjelpe deg med?" />
    </>
  );
}
