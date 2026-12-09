import { getPage } from "@/lib/pages";
import { getPost } from "@/lib/posts";
import { SITE } from "@/lib/site";

// Cards for "Les også" at the end of an information page. `related` in a page's
// front matter lists page slugs, post slugs or one of the addresses below.

export type RelatedCard = { href: string; title: string; text: string; label: string; icon: string };

const FIXED: Record<string, RelatedCard> = {
  botrygthjemme: {
    href: "/botrygthjemme/",
    title: "Bo Trygt Hjemme",
    text: "Nødknapp, sanntidsposisjon, samtaler og varsler – samlet i én enkel app for eldre og pårørende.",
    label: "App",
    icon: "smartphone",
  },
  "botrygthjemme/hvordan-bruke-appen": {
    href: "/botrygthjemme/hvordan-bruke-appen/",
    title: "Slik bruker du Bo Trygt Hjemme-appen",
    text: "Last ned, opprett konto, gi tillatelser, lag en gruppe og koble til en person med demens – steg for steg.",
    label: "Brukerveiledning",
    icon: "list",
  },
  "botrygthjemme-personvernerklaering": {
    href: "/botrygthjemme-personvernerklaering/",
    title: "Personvernerklæring for appen",
    text: "Hvordan Bo Trygt Hjemme samler inn, bruker, lagrer og beskytter personopplysninger i appen.",
    label: "Personvern",
    icon: "lock",
  },
  "kontakt-oss": {
    href: "/kontakt-oss/",
    title: "Kontakt oss",
    text: `Ring ${SITE.phone} eller send en e-post til ${SITE.email}, så hjelper vi deg.`,
    label: "Kontakt",
    icon: "phone",
  },
};

export function resolveRelated(slugs: string[], from: string): RelatedCard[] {
  return slugs.map((slug) => {
    const fixed = FIXED[slug];
    if (fixed) return fixed;
    const page = getPage(slug);
    if (page) return { href: `/${slug}/`, title: page.title, text: page.description, label: page.eyebrow, icon: page.icon };
    const post = getPost(slug);
    if (post) return { href: `/${slug}/`, title: post.title, text: post.excerpt, label: "Fagartikkel", icon: "book" };
    throw new Error(`content/pages/${from}.md: related "${slug}" is not a page, a post or a known address.`);
  });
}
