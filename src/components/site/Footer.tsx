import { FOOTER_LEGAL, FOOTER_NAV, FOOTER_SERVICES, SITE, SOCIAL } from "@/lib/site";
import { SmartLink } from "@/components/SmartLink";
import { Img } from "@/components/Img";
import { ArrowRight, Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Tiktok } from "@/components/icons";

const SOCIAL_ICONS = { linkedin: Linkedin, facebook: Facebook, instagram: Instagram, tiktok: Tiktok };
import { ConsentSettingsButton } from "@/components/site/CookieBanner";

const link = "text-sm text-nordic-muted transition-colors hover:text-nordic-deep";

// Light editorial footer, matching the home page design (code.html).
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id="Kontakt" className="border-t border-nordic-border bg-white font-jakarta text-nordic-ink">
      <div className="container-x pt-16 pb-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-b border-nordic-border pb-12 md:grid-cols-3 lg:grid-cols-[1.45fr_0.85fr_1.15fr_1fr_1.35fr] lg:gap-10">
          <div className="col-span-2 flex max-w-sm flex-col gap-5 md:col-span-3 lg:col-span-1">
            <SmartLink href="/" aria-label={SITE.shortName} className="w-fit">
              <Img src="/img/site/logo.png" alt="Bo Konsept AS" sizes="160px" className="h-[52px] w-auto" />
            </SmartLink>
            <p className="text-sm leading-relaxed text-nordic-muted">
              Bo konsept AS er et norskeid selskap etablert og drevet av helsepersonell med over 25 års erfaring innen
              omsorgstjenester.
            </p>
            <SmartLink
              href="/kontakt-oss/"
              className="group inline-flex w-fit items-center gap-2 rounded-full bg-nordic-teal px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgb(47_128_126/0.7)] transition-colors hover:bg-nordic-deep"
            >
              Kontakt oss
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </SmartLink>
            <ul aria-label="Følg oss" className="flex items-center gap-2.5">
              {SOCIAL.map((s) => {
                const Icon = SOCIAL_ICONS[s.icon];
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer me"
                      aria-label={`${SITE.shortName} på ${s.label}`}
                      title={s.label}
                      className="grid size-10 place-items-center rounded-full border border-nordic-border text-nordic-deep transition-colors hover:border-nordic-teal hover:bg-nordic-teal hover:text-white"
                    >
                      <Icon size={18} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <FooterCol title="Navigasjon">
            {FOOTER_NAV.map((l) => (
              <li key={l.label}>
                <SmartLink href={l.href} className={link}>
                  {l.label}
                </SmartLink>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Tjenester">
            {FOOTER_SERVICES.map((s) => (
              <li key={s.title}>
                <SmartLink href={s.href} className="group block">
                  <span className="text-sm text-nordic-muted transition-colors group-hover:text-nordic-deep">
                    {s.title}
                  </span>
                  <span className="block text-xs text-nordic-muted/70">{s.sub}</span>
                </SmartLink>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Juridisk">
            {FOOTER_LEGAL.map((l) => (
              <li key={l.label} className="text-sm text-nordic-muted/80">
                {l.href ? (
                  <SmartLink href={l.href} className={link}>
                    {l.label}
                  </SmartLink>
                ) : (
                  l.label
                )}
              </li>
            ))}
            <li>
              <ConsentSettingsButton className={`${link} cursor-pointer text-left`} />
            </li>
          </FooterCol>

          <FooterCol title="Kontakt" className="col-span-2 md:col-span-1">
            <li className="flex gap-3 text-sm text-nordic-muted">
              <MapPin size={17} className="mt-0.5 shrink-0 text-nordic-teal" />
              <span>
                {/* keep the house number with the street name */}
                {SITE.address.street.replace(/ (\S+)$/, " $1")}, <br />
                {SITE.address.postalCode} {SITE.address.city}, {SITE.address.country}
              </span>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className={`flex items-center gap-3 ${link}`}>
                <Mail size={17} className="shrink-0 text-nordic-teal" />
                {SITE.email}
              </a>
            </li>
            <li>
              <a href={SITE.phoneHref} className={`flex items-center gap-3 tabular-nums ${link}`}>
                <Phone size={17} className="shrink-0 text-nordic-teal" />
                {SITE.phone}
              </a>
            </li>
          </FooterCol>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-8 text-xs text-nordic-muted sm:flex-row sm:items-center">
          <p>
            Copyright © {year} <span className="font-semibold text-nordic-deep">Bo konsept AS</span> | Alle
            rettigheter forbeholdt
          </p>
          <p className="font-fmono tabular-nums">Organisasjonsnummer: {SITE.orgNumber}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <h3 className="text-sm font-bold text-nordic-deep">{title}</h3>
      <ul className="mt-4 space-y-2.5 text-sm leading-relaxed">{children}</ul>
    </div>
  );
}
