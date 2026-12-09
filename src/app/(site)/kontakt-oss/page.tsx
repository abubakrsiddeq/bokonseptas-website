import type { Metadata } from "next";
import { ContactForm } from "@/components/site/ContactForm";
import { PageHero } from "@/components/site/PageHero";
import { Mail, MapPin, Phone } from "@/components/icons";
import { delay } from "@/components/site/ui";
import { JsonLd } from "@/components/JsonLd";
import { siteOg } from "@/lib/meta";
import { breadcrumbJsonLd, graph } from "@/lib/seo";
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

export default function ContactPage() {
  const info = [
    { icon: <Mail size={22} />, title: "Kontor e-post", text: SITE.email, href: `mailto:${SITE.email}` },
    { icon: <Phone size={22} />, title: "Kontortelefon", text: SITE.phone, href: SITE.phoneHref },
    {
      icon: <MapPin size={22} />,
      title: "Kontoradresse",
      text: `${SITE.address.street},\n${SITE.address.postalCode} ${SITE.address.city}, ${SITE.address.country}`,
      href: `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`,
    },
  ];

  return (
    <>
      <JsonLd data={graph(breadcrumbJsonLd([{ name: "Kontakt oss", path: "/kontakt-oss/" }]))} />
      <PageHero title="Kontakt oss" />

      <section className="pb-24">
        <div className="container-x relative z-10 -mt-4 grid items-start gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10">
          <div data-reveal className="relative overflow-hidden rounded-[2rem] bg-brand-50 p-7 ring-1 ring-brand/15 md:p-11">
            <div aria-hidden="true" className="absolute -top-20 -right-20 size-56 rounded-full bg-white/60 blur-2xl" />
            <h2 className="relative text-[clamp(1.8rem,1.3rem+1.6vw,2.4rem)] font-semibold text-ink">Ta kontakt!</h2>
            <p className="relative mt-3 max-w-lg text-[16px] text-[#5d7183]">
              Har du et spørsmål eller trenger støtte? Ta kontakt, så kommer vi tilbake til deg snart.
            </p>
            <div className="relative mt-8">
              <ContactForm />
            </div>
          </div>

          <div className="grid gap-4">
            {info.map((item, i) => (
              <a
                key={item.title}
                href={item.href}
                {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                data-reveal
                style={delay(i + 1)}
                className="group flex items-start gap-4 rounded-3xl bg-white p-6 shadow-soft ring-1 ring-ink/[0.06] transition duration-500 ease-out-soft hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand text-white shadow-glow transition-transform duration-500 group-hover:scale-110">
                  {item.icon}
                </span>
                <span>
                  <span className="block font-semibold text-[#0f2a47]">{item.title}</span>
                  <span className="mt-1 block text-[15px] whitespace-pre-line text-ink-soft">{item.text}</span>
                </span>
              </a>
            ))}
            <div data-reveal style={delay(4)} className="overflow-hidden rounded-3xl shadow-soft ring-1 ring-ink/[0.06]">
              <iframe
                title={`Kart: ${SITE.address.street}, ${SITE.address.city}`}
                src={`https://maps.google.com/maps?q=${MAP_QUERY}&t=m&z=14&output=embed&iwloc=near`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-72 w-full border-0 grayscale-[0.2]"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
