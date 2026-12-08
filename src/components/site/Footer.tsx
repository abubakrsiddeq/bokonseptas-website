import { FOOTER_LEGAL, FOOTER_NAV, FOOTER_SERVICES, SITE } from "@/lib/site";
import { SmartLink } from "@/components/SmartLink";
import { Img } from "@/components/Img";
import { Mail, MapPin, Phone } from "@/components/icons";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id="Kontakt" className="relative isolate overflow-hidden bg-ink text-sand">
      {/* soft background glow */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 -right-32 -z-10 size-[520px] rounded-full bg-brand/20 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 -left-40 -z-10 size-[460px] rounded-full bg-brand/10 blur-3xl" />

      <div className="container-x pt-20 pb-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1.25fr_1fr_1.3fr] lg:gap-10">
          <div className="max-w-sm">
            <SmartLink href="/" className="inline-block overflow-hidden rounded-2xl ring-1 ring-white/10" aria-label={SITE.shortName}>
              <Img src="/img/site/logo-footer.png" alt="Bo Konsept AS" sizes="230px" className="h-auto w-[230px]" />
            </SmartLink>
            <p className="mt-6 text-[15px] leading-relaxed text-sand/85">
              Bo konsept AS er et norskeid selskap etablert og drevet av helsepersonell med over 25 års erfaring innen
              omsorgstjenester.
            </p>
          </div>

          <FooterCol title="Navigasjon">
            {FOOTER_NAV.map((l) => (
              <li key={l.label}>
                <SmartLink href={l.href} className="footer-link">
                  {l.label}
                </SmartLink>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Tjenester">
            {FOOTER_SERVICES.map((s) => (
              <li key={s.title}>
                <SmartLink href={s.href} className="group block">
                  <span className="footer-link">{s.title}</span>
                  <span className="block text-[13.5px] text-sand/55">{s.sub}</span>
                </SmartLink>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Juridisk">
            {FOOTER_LEGAL.map((l) => (
              <li key={l} className="text-[15px] text-sand/70">
                {l}
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Kontakt">
            <li>
              <span className="flex gap-3 text-[15px] text-sand/85">
                <MapPin size={18} className="mt-1 shrink-0 text-brand-300" />
                <span>
                  {SITE.address.street}, <br />
                  {SITE.address.postalCode} {SITE.address.city}, {SITE.address.country}
                </span>
              </span>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 text-[15px] text-sand/85 transition-colors hover:text-white">
                <Mail size={18} className="shrink-0 text-brand-300" />
                {SITE.email}
              </a>
            </li>
            <li>
              <a href={SITE.phoneHref} className="flex items-center gap-3 text-[15px] text-sand/85 transition-colors hover:text-white">
                <Phone size={18} className="shrink-0 text-brand-300" />
                {SITE.phone}
              </a>
            </li>
          </FooterCol>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-[14px] text-sand/70 md:flex-row md:items-center md:justify-between">
          <p>
            Copyright © {year} <span className="font-semibold text-brand-300">Bo konsept AS</span> | Alle rettigheter
            forbeholdt
          </p>
          <p>
            Organisasjonsnummer: <b className="font-semibold text-sand">{SITE.orgNumber}</b>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-[17px] font-semibold text-white">{title}</h3>
      <span aria-hidden="true" className="mt-3 block h-0.5 w-8 rounded-full bg-brand" />
      <ul className="mt-5 space-y-3">{children}</ul>
    </div>
  );
}
