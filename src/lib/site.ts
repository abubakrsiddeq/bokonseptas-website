// Company details and navigation, shared by header, footer, contact page and SEO.

// Official profiles: shown as icons in the footer and listed as "sameAs" in the
// Organization structured data. Only add real URLs.
export const SOCIAL = [
  { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/company/bokonseptas" },
  { label: "Facebook", icon: "facebook", href: "https://www.facebook.com/people/Bo-Konsept-As/61591745447677/" },
  { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/bokonseptas.no/" },
  { label: "TikTok", icon: "tiktok", href: "https://www.tiktok.com/@bokonseptas" },
] as const;

export const SITE = {
  name: "BO KONSEPT AS",
  shortName: "Bo Konsept AS",
  tagline: "Skap Trygghet, Styrk Livskvalitet",
  url: "https://bokonseptas.no",
  // Default meta description (home page and pages without their own)
  description:
    "Norsk-eid selskap drevet av helsepersonell med over 25 års erfaring. Vi står bak appen Bo Trygt Hjemme og hjelper familier og kommuner når noen får demens.",
  email: "post@bokonseptas.no",
  phone: "458 07 438",
  phoneHref: "tel:+4745807438",
  address: {
    street: "Kristian Bogneruds vei 43",
    postalCode: "0956",
    city: "Oslo",
    country: "Norway",
  },
  orgNumber: "936 012 213",
  // Profiles listed as "sameAs" in the Organization structured data
  sameAs: SOCIAL.map((s) => s.href) as string[],
} as const;

export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
  children?: NavItem[];
};

// Same structure and links as the WordPress "Main Menu".
export const MAIN_NAV: NavItem[] = [
  { label: "Hjem", href: "/" },
  { label: "Om oss", href: "/om-oss/" },
  { label: "Våre tjenester", href: "/#Våre-tjenester" },
  { label: "Siste artikler", href: "/#Siste-artikler" },
  {
    label: "Våre produkter",
    href: "/",
    children: [
      {
        label: "Bo Trygt Hjemme",
        href: "/botrygthjemme/",
        children: [
          { label: "Personvernerklæring", href: "/botrygthjemme-personvernerklaering/" },
          { label: "Hvordan Bruke Appen", href: "/botrygthjemme/hvordan-bruke-appen/" },
          { label: "Portal", href: "https://portal.bokonseptas.no", external: true },
        ],
      },
      {
        label: "Fagjulekalender",
        href: "https://fagjulekalender.bokonseptas.no/",
        external: true,
        children: [
          { label: "Slik fungerer det", href: "https://fagjulekalender.bokonseptas.no/#how-h", external: true },
          { label: "Logg inn", href: "https://fagjulekalender.bokonseptas.no/logg-inn", external: true },
          { label: "Profil", href: "https://fagjulekalender.bokonseptas.no/profil", external: true },
        ],
      },
    ],
  },
];

export const FOOTER_NAV: NavItem[] = [
  { label: "Hjem", href: "/" },
  { label: "Om oss", href: "/om-oss/" },
  { label: "Våre tjenester", href: "/#Våre-tjenester" },
  { label: "For kommuner", href: "/for-kommuner/" },
  { label: "Kontakt oss", href: "/kontakt-oss/" },
  { label: "Siste nytt", href: "/siste-nytt/" },
];

export const FOOTER_SERVICES = [
  { title: "Lavterskel", sub: "landsdekkende trygghetspakke", href: "/botrygthjemme/" },
  { title: "Boligtilpasning", sub: "Administrativt Tildelt Bruker", href: "/boligtilpasning/" },
  { title: "Kompetanseportalen", sub: "Et fleksibelt læringsverktøy", href: "/kompetanseportalen/" },
];

// Items without href are shown as plain text until their page exists.
export const FOOTER_LEGAL: { label: string; href?: string }[] = [
  { label: "Samsvarsoversikt", href: "/samsvarsoversikt/" },
  { label: "Bruksvilkår", href: "/bruksvilkar/" },
  { label: "Personvernerklæring", href: "/personvern/" },
  { label: "Informasjonskapsler", href: "/informasjonskapsler/" },
  { label: "Personverngrunnlag", href: "/personverngrunnlag/" },
];

// Paths of routes that live under the Bo Trygt Hjemme root layout. Links between
// the two root layouts must be plain <a> (full page load), not next/link.
export const BTH_PATHS = ["/botrygthjemme", "/botrygthjemme-personvernerklaering"];
export const isBthPath = (href: string) => BTH_PATHS.some((p) => href.startsWith(p));
