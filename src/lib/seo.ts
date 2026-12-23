// Structured data (schema.org JSON-LD) shared by the pages.
// Check changes with https://search.google.com/test/rich-results after deploy.

import { SITE } from "@/lib/site";

export const ORG_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;

export const abs = (path: string) => (path.startsWith("http") ? path : `${SITE.url}${path}`);

type Json = Record<string, unknown>;

export function organizationJsonLd(): Json {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.shortName,
    legalName: SITE.name,
    url: `${SITE.url}/`,
    logo: { "@type": "ImageObject", url: abs("/brand/icon-512.png"), width: 512, height: 512 },
    image: abs("/brand/og-image.jpg"),
    description: SITE.description,
    email: SITE.email,
    telephone: "+47 458 07 438",
    taxID: SITE.orgNumber,
    identifier: {
      "@type": "PropertyValue",
      propertyID: "Organisasjonsnummer",
      value: SITE.orgNumber.replace(/\s/g, ""),
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      postalCode: SITE.address.postalCode,
      addressLocality: SITE.address.city,
      addressCountry: "NO",
    },
    areaServed: { "@type": "Country", name: "Norge" },
    knowsAbout: ["Demens", "Kognitiv svikt", "Demensomsorg", "Velferdsteknologi", "Lokaliseringsteknologi", "Hjemmetjenester"],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: "+47 458 07 438",
      email: SITE.email,
      areaServed: "NO",
      availableLanguage: ["Norwegian", "English"],
    },
    ...(SITE.sameAs.length > 0 ? { sameAs: SITE.sameAs } : {}),
  };
}

export function websiteJsonLd(): Json {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE.shortName,
    alternateName: ["Bokonsept", "Bo Konsept"],
    url: `${SITE.url}/`,
    inLanguage: "nb-NO",
    publisher: { "@id": ORG_ID },
  };
}

/** Breadcrumb trail; "Hjem" is added in front. Paths are site-relative ("/siste-nytt/"). */
export function breadcrumbJsonLd(items: { name: string; path: string }[]): Json {
  const all = [{ name: "Hjem", path: "/" }, ...items];
  return {
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  };
}

export function faqJsonLd(faq: { q: string; a: string }[]): Json {
  return {
    "@type": "FAQPage",
    mainEntity: faq.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

/** Wraps one or more objects in a single JSON-LD document. */
export function graph(...nodes: Json[]): Json {
  return { "@context": "https://schema.org", "@graph": nodes };
}
