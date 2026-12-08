// Company details and navigation, shared by header, footer, contact page and SEO.

export const SITE = {
  name: "BO KONSEPT AS",
  shortName: "Bo Konsept AS",
  tagline: "Skap Trygghet, Styrk Livskvalitet",
  url: "https://bokonseptas.no",
  description:
    "Bo Konsept AS tilbyr innovative omsorgsløsninger for kognitiv svikt, som forbedrer trygghet og livskvalitet med over 25 års erfaring.",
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
  { label: "Om oss", href: "/#Omoss" },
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
  { label: "Om oss", href: "/#Omoss" },
  { label: "Våre tjenester", href: "/#Våre-tjenester" },
  { label: "Kontakt oss", href: "/#Kontakt" },
  { label: "Siste nytt", href: "/siste-nytt/" },
];

export const FOOTER_SERVICES = [
  { title: "Lavterskel", sub: "landsdekkende trygghetspakke", href: "/#Våre-tjenester" },
  { title: "Boligtilpasning", sub: "Administrativt Tildelt Bruker", href: "/#Våre-tjenester" },
  { title: "Kompetanseportalen", sub: "Et fleksibelt læringsverktøy", href: "/#Våre-tjenester" },
];

export const FOOTER_LEGAL = [
  "Samsvarsoversikt",
  "Bruksvilkår",
  "Personvernerklæring",
  "Informasjonskapsler",
  "Personverngrunnlag",
];

// Paths of routes that live under the Bo Trygt Hjemme root layout. Links between
// the two root layouts must be plain <a> (full page load), not next/link.
export const BTH_PATHS = ["/botrygthjemme", "/botrygthjemme-personvernerklaering"];
export const isBthPath = (href: string) => BTH_PATHS.some((p) => href.startsWith(p));
