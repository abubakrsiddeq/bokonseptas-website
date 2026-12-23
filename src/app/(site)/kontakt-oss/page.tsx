import type { Metadata } from "next";
import { ContactForm } from "@/components/site/ContactForm";
import { ConsentMap } from "@/components/site/ConsentMap";
import { ArrowRight, Compass, External, List, Lock, Mail, MapPin, Phone } from "@/components/icons";
import { SmartLink } from "@/components/SmartLink";
import { Breadcrumbs, delay } from "@/components/site/ui";
import { RelatedCards } from "@/components/site/page/RelatedCards";
import { JsonLd } from "@/components/JsonLd";
import { siteOg } from "@/lib/meta";
import { resolveRelated } from "@/lib/related";
import { abs, breadcrumbJsonLd, graph, ORG_ID, WEBSITE_ID } from "@/lib/seo";
import { SITE } from "@/lib/site";

const DESCRIPTION =
  "Ring 458 07 438, send e-post til post@bokonseptas.no eller bruk skjemaet. Vi svarer på spørsmål om tjenestene, appen og samarbeid med kommuner.";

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
  { icon: <Mail size={22} />, title: "Kontor e-post", text: SITE.email, href: `mailto:${SITE.email}`, action: "Send e-post" },
  { icon: <Phone size={22} />, title: "Kontortelefon", text: SITE.phone, href: SITE.phoneHref, action: "Ring oss" },
  {
    icon: <MapPin size={22} />,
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

      <section className="pt-32 pb-12 md:pt-40 md:pb-16">
        <div className="container-x grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <Breadcrumbs items={[{ label: "Kontakt oss" }]} />
            <span style={delay(1)} className="rise eyebrow mt-6">
              <Phone size={14} />
              Kontakt
            </span>
            <h1 style={delay(1)} className="rise page-title mt-5">
              Kontakt oss
            </h1>
          </div>
          <p style={delay(2)} className="rise text-base leading-relaxed text-nordic-muted lg:col-span-4 lg:pb-2">
            Har du spørsmål om tjenestene våre, appen Bo Trygt Hjemme eller et samarbeid? Ring oss, send en e-post eller bruk
            skjemaet nedenfor.
          </p>
        </div>
      </section>

      {/* Ways to reach us */}
      <section aria-label="Kontaktinformasjon">
        <ul className="container-x grid gap-4 md:grid-cols-3 md:gap-6">
          {INFO.map((item, i) => (
            <li key={item.title}>
              <a
                href={item.href}
                {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                style={delay(i + 2)}
                className="rise card card-hover group flex h-full flex-col gap-4 p-6 md:p-7"
              >
                <span className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-nordic-teal transition-colors duration-500 group-hover:bg-nordic-teal group-hover:text-white">
                    {item.icon}
                  </span>
                  <span className="font-fmono text-xs text-nordic-muted">{String(i + 1).padStart(2, "0")}</span>
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-xs font-semibold tracking-widest text-nordic-coral uppercase">{item.title}</span>
                  <span className="mt-2 mb-5 block font-editorial text-xl leading-snug font-semibold break-words whitespace-pre-line text-nordic-deep">
                    {item.text}
                  </span>
                  <span className="mt-auto inline-flex items-center gap-1.5 border-t border-nordic-border pt-4 text-sm font-semibold text-nordic-deep transition-colors group-hover:text-nordic-teal">
                    {item.action}
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="pt-12 pb-20 md:pt-16 md:pb-24">
        <div className="container-x grid items-start gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-10">
          <div data-reveal className="card p-7 md:p-11">
            <span className="kicker">Skjema</span>
            <h2 className="mt-2 font-editorial text-[clamp(1.9rem,1.4rem+1.4vw,2.5rem)] font-semibold text-nordic-deep">
              Ta kontakt!
            </h2>
            <p className="mt-3 max-w-lg text-base text-nordic-muted">
              Har du et spørsmål eller trenger støtte? Ta kontakt, så kommer vi tilbake til deg snart.
            </p>
            <div className="mt-8 border-t border-nordic-border pt-8">
              <ContactForm />
            </div>
            <p className="mt-8 flex items-start gap-2.5 border-t border-nordic-border pt-6 text-sm leading-relaxed text-nordic-muted">
              <Lock size={16} className="mt-0.5 shrink-0 text-nordic-teal" />
              <span>
                Opplysningene du sender, brukes til å svare deg. Les mer i{" "}
                <SmartLink
                  href="/personvern/"
                  className="font-medium text-nordic-teal underline decoration-nordic-teal/35 underline-offset-4 hover:decoration-nordic-teal"
                >
                  personvernerklæringen
                </SmartLink>
                .
              </span>
            </p>
          </div>

          <aside className="grid gap-5 lg:sticky lg:top-28">
            <div data-reveal className="card overflow-hidden">
              <ConsentMap
                title={`Kart: ${SITE.address.street}, ${SITE.address.city}`}
                src={`https://maps.google.com/maps?q=${MAP_QUERY}&t=m&z=14&output=embed&iwloc=near`}
                address={`${SITE.address.street},\n${SITE.address.postalCode} ${SITE.address.city}`}
              />
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-nordic-border p-5">
                <div className="text-sm leading-relaxed">
                  <p className="font-semibold text-nordic-deep">{SITE.shortName}</p>
                  <p className="font-fmono text-xs text-nordic-muted">Org.nr. {SITE.orgNumber}</p>
                </div>
                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-nordic-border bg-nordic-linen px-4 py-2 text-sm font-semibold text-nordic-deep transition-colors hover:border-nordic-teal hover:bg-nordic-teal hover:text-white"
                >
                  <Compass size={16} />
                  Veibeskrivelse
                  <External size={14} />
                </a>
              </div>
            </div>

            <div data-reveal style={delay(1)} className="rounded-editorial bg-nordic-deep p-6 text-white md:p-7">
              <span className="grid size-11 place-items-center rounded-xl bg-white/10 text-brand-300">
                <List size={20} />
              </span>
              <p className="mt-4 font-editorial text-xl font-semibold">Trenger du hjelp med appen?</p>
              <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                Brukerveiledningen for Bo Trygt Hjemme viser hele oppsettet steg for steg.
              </p>
              <SmartLink
                href="/botrygthjemme/hvordan-bruke-appen/"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-300 transition-colors hover:text-white"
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
