# SEO plan – bokonseptas.no

Written 2026-12-09. Goal: rank Bo Konsept AS and Bo Trygt Hjemme at the top of Google in Norway for dementia, cognitive impairment and welfare-technology searches, then build an English presence for the rest of Europe.

This file is written so that Claude (or anyone) can carry it out one task at a time. Each task has an ID (for example `1.2`). Ask Claude: "Read SEO-PLAN.md and do task 1.2."

---

## Status (2026-12-09)

Phases 1–3 were carried out in code on 2026-12-09 (not yet deployed). What is done and what is left is in the checklist in section 12. In short:

- **Done in code:** redirects, structured data, titles and descriptions, home `<h1>`, share images, sitemap dates, seven new pages (`/om-oss/`, `/boligtilpasning/`, `/kompetanseportalen/`, `/for-kommuner/`, `/lokaliseringsteknologi-demens/`, `/personvern/`, `/informasjonskapsler/`), links from menu, footer, home and posts, meta fixes on the four posts, 20 article briefs in `docs/content-briefs.md`.
- **Also fixed:** home page and Bo Trygt Hjemme pages had no share image or site name in their Open Graph tags (a page's `openGraph` replaced the layout's).
- **Needs the owner:** Search Console and Bing accounts, Google Business Profile, team and author details, social profile URLs, a decision on a cookie consent banner, review of the two legal pages, and writing the articles.

## 0. Rules for whoever carries out this plan

1. Read `AGENTS.md` first. This is Next.js 16: read the relevant guide in `node_modules/next/dist/docs/` before writing code.
2. Keep the build working on Hostinger: `next build --webpack` and a plain-JS `next.config.mjs` (Hostinger's build server has an old glibc).
3. **Existing visible text stays as it is** unless the owner has approved the change (see section 9, "Decisions for the owner"). Changing markup around the same text (for example turning a `<p>` into part of an `<h1>`) is allowed. New pages and new sections are additions and need the owner's go-ahead for the batch they belong to.
4. **Never change these three addresses:** `/botrygthjemme/`, `/botrygthjemme/hvordan-bruke-appen/`, `/botrygthjemme-personvernerklaering/` (the privacy page is linked from Google Play).
5. **The owner writes the blog posts.** Claude may write briefs, outlines, titles and meta descriptions for posts, and drafts only when the owner asks for them.
6. **Nothing invented.** No made-up reviews, ratings, authors, credentials, customer numbers, statistics or quotes, in the page text or in structured data. Health facts need a reliable source (Helsedirektoratet, Helsenorge, FHI, Aldring og helse, Nasjonalforeningen for folkehelsen, peer-reviewed research).
7. After every change: `npm run lint`, `npm run typecheck`, `npm run build`, then check the generated HTML in `out/` (title, description, canonical, JSON-LD). Validate structured data with Google's Rich Results Test after deploy.
8. Ask the owner before committing or pushing.
9. The WordPress backup in `~/Documents/bo-konsept-wp` holds personal data and secrets. Never print, copy or commit its contents.

---

## 1. Where the site stands today

### What is already good

| Area | State |
| --- | --- |
| Speed | Static pre-rendered pages, WebP images in several sizes, self-hosted fonts, YouTube and Tawk.to load late |
| Basics | Every page has a title, description and canonical URL; `lang="nb"`; one `<h1>` per page; HTTPS with HTTP → HTTPS redirect |
| Crawling | `robots.txt` and `sitemap.xml` exist, real 404 status for missing pages, RSS feed |
| Structured data | `Organization` (site-wide), `BlogPosting` (posts), `MobileApplication` (Bo Trygt Hjemme) |
| Content | 4 Norwegian articles on dementia topics, a detailed bilingual app guide, a bilingual privacy policy |

### Problems found (checked on the live site, 2026-12-09)

| # | Problem | Evidence | Impact |
| --- | --- | --- | --- |
| P1 | `www.bokonseptas.no` answers 200 instead of redirecting to `bokonseptas.no` | `curl -I https://www.bokonseptas.no/` → `HTTP/2 200` | Two copies of the site. The canonical tag limits the damage, but a 301 is the proper fix |
| P2 | Old WordPress addresses give 404 | `/feed/`, `/category/bokonsept/`, `/sitemap_index.xml`, `/botrygthjemme-2/` → 404 | Links from other sites to those old addresses are lost. The redirects in `public/.htaccess` are **not** running |
| P3 | The live site is not the static export the README describes | Pages carry `x-powered-by: Next.js` and `x-nextjs-cache` headers (a Next.js server), while images get the `.htaccess` cache headers and `contact.php` runs | Redirects, headers and caching may need to be set up in a different place than `.htaccess` (task 1.1) |
| P4 | Home page title and `<h1>` contain no search words | Title "Skap Trygghet, Styrk Livskvalitet - BO KONSEPT AS"; h1 "Velkommen til Bo Konsept AS" | Google cannot tell from the strongest signals that the page is about dementia, cognitive impairment or welfare technology |
| P5 | Services have no pages of their own | Boligtilpasning, Kompetanseportalen and the app live only in collapsed cards on the home page, linked by `/#Våre-tjenester` | Nothing can rank for "boligtilpasning demens Oslo", "kompetanse hjemmetjenesten" and similar searches |
| P6 | No "about us" page, no named authors | `/#Omoss` is a home-page section; every post is written by "Bo Konsept AS" | Dementia is a health topic. Google holds health pages to a higher standard of experience and trust (E-E-A-T) and looks for real, qualified people behind the content |
| P7 | Legal pages do not exist | Footer items "Personvernerklæring", "Informasjonskapsler", "Bruksvilkår" etc. are plain text, not links | Weaker trust signals; Tawk.to, YouTube and Google Maps set cookies without a consent notice (also a legal risk under Norwegian cookie rules) |
| P8 | Post meta data errors | "En ny æra i diagnostisering av Alzheimers sykdom" has the excerpt of the dementia-prevention post; the delirium post's `seoDescription` is ~290 characters with missing spaces ("kjennetegnesav"); "Når ordene ikke strekker til" `seoDescription` is ~200 characters | Wrong or cut-off text in Google results and on post cards |
| P9 | Sitemap dates are not real | Static pages get the build time as `lastmod` on every build | Google learns to ignore the site's `lastmod` values |
| P10 | Bo Trygt Hjemme mixes two languages on one URL | Norwegian and English text are both in the HTML of `/botrygthjemme/`; a script hides one | The English version cannot rank on its own anywhere in Europe; the Norwegian page carries English text |
| P11 | Thin content footprint | 9 indexable pages, 4 articles, last post April 2026 | Too little content to compete for the dementia topic as a whole |
| P12 | Brand name written four ways | "BO KONSEPT AS", "Bo Konsept AS", "Bo konsept AS", "BoKonsept" | Small, but a consistent name helps Google connect the website, Google Business Profile and directory listings |

---

## 2. Strategy in one page

1. **Norway first, in Norwegian.** The `.no` domain tells Google the site is for Norway. That is an advantage at home and a handicap abroad. Win Norwegian searches first; that is where the customers (municipalities, care staff, families) are.
2. **Two audiences, two kinds of pages.**
   - *Families and people affected* (B2C): searches like "tidlige tegn på demens", "GPS for personer med demens", "trygghetsapp for eldre". They find the articles and the Bo Trygt Hjemme page.
   - *Municipalities and care services* (B2B): searches like "velferdsteknologi kommune", "lokaliseringsteknologi demens", "kompetanse hjemmetjenesten", "Bo trygt hjemme-reformen". They need service pages and a page aimed at municipalities.
3. **Own one topic deeply:** safety and quality of life at home with cognitive impairment and dementia. Pillar pages plus regular, expert-written articles that link to each other and to the services.
4. **Show the people behind it.** Health professionals with 25+ years of experience is the company's strongest asset. Put names, roles and qualifications on the site and on every article.
5. **Europe second, in English (and later other languages only for real markets).** English pages under `/en/` with `hreflang`, starting with Bo Trygt Hjemme. Decide later whether a `.com` domain is worth it (section 8).

Realistic timing: technical fixes show within weeks; new pages and articles usually need 3–6 months to reach page one; competitive head terms take 6–12 months and links from other sites. Nobody can promise position 1. The plan aims at steady, measurable growth.

---

## 3. Keyword map

Search volumes must be checked before writing (Google Keyword Planner, Google Search Console after a few weeks, or a paid tool such as Ahrefs, Semrush or SE Ranking). The words below are the starting list; adjust after checking.

| Cluster | Example searches (Norwegian) | Intent | Target page |
| --- | --- | --- | --- |
| Brand | bo konsept, bo konsept as, bo trygt hjemme app | Navigational | `/`, `/botrygthjemme/` |
| Safety app / GPS | GPS demens, lokaliseringsteknologi demens, sporing av personer med demens, trygghetsapp eldre, trygghetsalarm app, app for pårørende | Commercial | `/botrygthjemme/`, new pillar `/lokaliseringsteknologi-demens/` |
| Welfare technology (B2B) | velferdsteknologi demens, velferdsteknologi kommune, leverandør velferdsteknologi, innføring av velferdsteknologi | Commercial | new `/for-kommuner/` |
| The reform | bo trygt hjemme reformen, Meld. St. 24, bo trygt hjemme eldre | Informational | new article + `/for-kommuner/` |
| Housing | boligtilpasning demens, bolig for personer med demens Oslo, tilrettelagt bolig kognitiv svikt | Commercial / local | new `/boligtilpasning/` |
| Staff training | kompetanse hjemmetjenesten, opplæring hjemmetjenesten demens, fagjulekalender, kompetansejulekalender | Commercial | new `/kompetanseportalen/` (links to fagjulekalender.bokonseptas.no) |
| Dementia knowledge | tidlige tegn på demens, demens symptomer, Alzheimers stadier, demens og uro, vandring demens, yngre personer med demens | Informational | articles (section 6) |
| Family / carers | pårørende demens råd, hvordan snakke med en person med demens, avlastning pårørende | Informational | articles, link to the app |
| Related conditions | hva er delirium, delirium eldre, Alzheimers blodprøve | Informational | existing articles (improve them) |
| English (phase 3) | dementia GPS tracker app, dementia safety app, app for dementia caregivers, welfare technology Norway | Commercial | `/en/…` pages |

Rule: **one main search phrase per page**, so two pages never compete for the same search.

---

## 4. Phase 1 – technical fixes (week 1–2)

### 1.1 Find out how Hostinger serves the site

*Result (2026-12-09):* the live server applies the redirect rules from the Next.js build (it already answered `/kontakt-oss` with Next's 308 trailing-slash redirect), so redirects now live in `next.config.mjs` as well as `public/.htaccess`. Still worth confirming in hPanel which command Hostinger runs, because `next start` refuses `output: "export"`.

- Check hPanel: is this a Node.js app (running `next start` or similar) or static files from `out/`? Which `.htaccess` is in `public_html`?
- Result decides where redirects and headers go:
  - **Cloudflare is in front** (`server: cloudflare`). If the owner controls the Cloudflare account, its Redirect Rules work no matter how Hostinger serves the site. Preferred.
  - **Static `out/` served by LiteSpeed:** fix the deploy so our `out/.htaccess` is the one used.
  - **Next.js server:** `output: "export"` does not support `redirects()` in `next.config.mjs`; the choice between "static" and "server" has to be made first, and the README and memory updated.
- Done when: the owner knows the setup and the redirect method is chosen.

### 1.2 Redirects (fixes P1, P2)
- `https://www.bokonseptas.no/*` → `https://bokonseptas.no/*` (301).
- Every rule now in `public/.htaccess`: `/botrygthjemme-2/`, `/category/…`, `/tag/…`, `/author/…`, `/page/N/`, `/feed/`, `/comments/feed/`, `/sitemap_index.xml`, `*-sitemap.xml`, `/wp-sitemap*.xml`.
- Find any other old WordPress addresses: Google Search Console → Pages → "Not found (404)", the Wayback Machine (`web.archive.org/web/*/bokonseptas.no/*`), or only the post slugs from the backup's `wp_posts` table (read locally, print nothing else). Each old URL with links or traffic gets a 301 to the closest new page.
- Done when: `curl -I` on each old address returns 301 to the right page, and www returns 301.

### 1.3 Sitemap with real dates (fixes P9)
- `src/app/sitemap.ts`: give each fixed page a real "last changed" date (a constant updated when the page changes, or the last git commit date of its source file). Drop `priority` (Google ignores it).
- Add every new page from phase 2 as it is created.

### 1.4 Structured data
- `src/app/(site)/layout.tsx` – extend `Organization`: `legalName` "Bo Konsept AS", `alternateName`, `logo` as `ImageObject`, `foundingDate`, `areaServed: "NO"`, `contactPoint` (customer service, phone, email, languages nb/en), `sameAs` (Brønnøysund/Proff page, LinkedIn, Facebook, YouTube – only real profiles the owner gives).
- Add a `WebSite` object (`name`, `url`, `inLanguage: "nb-NO"`, `publisher`).
- `BreadcrumbList` on posts (Hjem → Siste nytt → post), the app guide and the privacy page.
- `BlogPosting` (`src/app/(site)/[slug]/page.tsx`): `inLanguage: "nb-NO"`, `publisher.logo`, author as `Person` with `jobTitle` and `url` to their bio once authors exist (task 2.6), image as a 1200×630 JPG (task 1.7).
- `MobileApplication` (`src/app/(bth)/botrygthjemme/page.tsx`): add `description`, `url`, `screenshot`, `offers` (price and currency, only after the owner confirms the price). Add `aggregateRating` only if it copies real store ratings and is kept up to date; otherwise leave it out.
- Done when: Rich Results Test and the Schema.org validator show no errors on every page type.

### 1.5 Titles and descriptions (fixes P4, P8 – needs owner approval, see 9.1)
Proposed (titles ≤ 60 characters, descriptions about 110–160):

| Page | Proposed title | Proposed description (draft) |
| --- | --- | --- |
| `/` | Bo Konsept AS – velferdsteknologi og trygghet ved demens | Norsk-eid selskap drevet av helsepersonell med over 25 års erfaring. Vi lager trygghetsløsninger for personer med kognitiv svikt og demens. |
| `/siste-nytt/` | Fagartikler om demens og kognitiv svikt (+ " - BO KONSEPT AS") | Fagartikler om demens, kognitiv svikt, velferdsteknologi og pårørendestøtte, skrevet av helsepersonell i Bo Konsept AS. |
| `/kontakt-oss/` | Kontakt oss (keep) | Ring 458 07 438 eller send e-post til post@bokonseptas.no. Bo Konsept AS, Kristian Bogneruds vei 43, 0956 Oslo. |
| `/botrygthjemme/` | Bo Trygt Hjemme – trygghetsapp med GPS ved demens | Keep the current one (good length and wording) |
| `/botrygthjemme/hvordan-bruke-appen/` | Slik bruker du Bo Trygt Hjemme-appen – steg for steg | Komplett guide: last ned, opprett konto, gi tillatelser, lag en gruppe og koble til en person med demens. iPhone og Android. |
| Posts | Review each post: `seoTitle` with the main search phrase, `seoDescription` ≤ 160 characters | Fix P8 in the same pass |

The English `META.en` in the Bo Trygt Hjemme pages gets matching updates.

### 1.6 Stronger `<h1>` on the home page without changing text
- `src/components/site/home/Hero.tsx`: make the line "Et Norskeid Selskap Spesialisert på Kognitiv Svikt og Demensomsorg" part of the `<h1>` (for example a `<span className="block …">` inside it), keeping the exact text and the same look.
- Done when: the page looks the same and the `<h1>` contains "Kognitiv Svikt og Demensomsorg".

### 1.7 Share images
- `scripts/optimize-images.mjs`: also write a 1200×630 JPG for each post image (`/img/blog/<name>-og.jpg`), and use it in `openGraph.images` and the `BlogPosting` image. Some platforms (LinkedIn, older apps) do not show WebP previews.

### 1.8 Smaller fixes
- `poweredByHeader: false` in `next.config.mjs` (only matters if a Next.js server serves the site; harmless otherwise).
- `lang="no"` on the Bo Trygt Hjemme pages → `nb` (default) / `en`, the same codes as the main site.
- Image `alt` text check across pages (decorative images keep `alt=""`).
- Core Web Vitals: run PageSpeed Insights on `/`, a post, `/botrygthjemme/` and the guide, mobile. Target LCP < 2.5 s, INP < 200 ms, CLS < 0.1. Fix what fails.

### 1.9 Search engine accounts (owner, with Claude's help)
- **Google Search Console**: Domain property `bokonseptas.no` (DNS verification), submit `https://bokonseptas.no/sitemap.xml`, request indexing of the main pages, check "Pages" and "Core Web Vitals".
- **Bing Webmaster Tools**: import from Search Console, submit the sitemap. Bing also feeds ChatGPT search and Copilot.
- Write down the baseline (clicks, impressions, average position) on the day of setup.

---

## 5. Phase 2 – pages that can rank (week 2–6)

Every new page: Norwegian, its own main search phrase (section 3), 800–1500 words of useful text, at least one image with good `alt`, clear call to action (contact or download), links to and from related pages, title/description/canonical, `BreadcrumbList`, added to the sitemap. Text is drafted by Claude **from facts the owner provides** and approved by the owner before going live.

| ID | Page | Address | Main search phrase | Owner must provide |
| --- | --- | --- | --- | --- |
| 2.1 | Om oss | `/om-oss/` | bo konsept as / helsepersonell demens | Team names, roles, qualifications (e.g. "spesialsykepleier i demens"), photos, history, founding year – with each person's consent |
| 2.2 | Boligtilpasning | `/boligtilpasning/` | boligtilpasning demens Oslo | Who it is for, how it works, how to apply, area covered, who pays |
| 2.3 | Kompetanseportalen | `/kompetanseportalen/` | kompetanse hjemmetjenesten / kompetansejulekalender | Prices or how to buy, topics, sample content; links to `fagjulekalender.bokonseptas.no` |
| 2.4 | For kommuner | `/for-kommuner/` | velferdsteknologi kommune / lokaliseringsteknologi | How municipalities buy (agreement, pilot, price model), the portal, data security (GDPR, where data is stored), support, references (only real ones) |
| 2.5 | Pillar: GPS and location technology for dementia | `/lokaliseringsteknologi-demens/` | lokaliseringsteknologi demens / GPS demens | Facts check; covers law and consent (pasient- og brukerrettighetsloven § 4-6 a – verify current wording), ethics, how to choose, and links to Bo Trygt Hjemme |
| 2.6 | Author pages | `/om-oss/#name` or `/forfatter/<name>/` | – | Short bio per author; every post gets a byline "Skrevet av … / Faglig gjennomgått av …" and a "last updated" date |
| 2.7 | Legal pages | `/personvern/`, `/informasjonskapsler/`, `/bruksvilkar/` | – | Legal text (owner or their adviser). Turn the footer items into links. Add a consent banner for Tawk.to, YouTube and Maps, or load them only after consent |
| 2.8 | FAQ | on each page instead of `/ofte-stilte-sporsmal/` | – | Done as FAQ sections (with FAQPage data) on the service pages, the pillar page and Bo Trygt Hjemme. A separate FAQ page would repeat them. Add real questions customers ask over time |

Linking changes that come with these pages (needs approval as additions):
- Home "Våre tjenester" cards: add a "Les mer om …" link to each new service page.
- Main menu and footer: point "Om oss" and the three services to the new pages instead of home-page anchors.
- `FOOTER_SERVICES` in `src/lib/site.ts`: link to the new pages.

---

## 6. Phase 3 – content plan (month 2 onwards, ongoing)

**Rhythm:** at least 2 articles a month (4 is better), written by the owner or the team, each with a named author, sources at the end and a "last updated" date. Update older articles once a year.

**Each article:** one main search phrase in the title, the first paragraph and one subheading; 1200–2000 words; short paragraphs and subheadings (`##` in Markdown) for each question; a short summary at the top that answers the question directly (this is what Google's AI Overviews and ChatGPT quote); 3–5 links to other articles and at least one to a service page or Bo Trygt Hjemme; one image with `alt`; `seoTitle`, `seoDescription` and `excerpt` filled in.

**Improve the existing four first:**
- Fix P8 (wrong excerpt, long descriptions).
- Add subheadings, sources, author, links to each other and to `/botrygthjemme/`.
- "Når ordene ikke strekker til": give it a clearer `seoTitle`, e.g. "Kommunikasjon med personer med demens – praktiske råd" (owner approval).

**Topic list:** the up-to-date list, with outlines, sources and internal links, is in `docs/content-briefs.md`. It replaces the table below, which was changed so new posts do not compete with the new pages and existing posts (GPS law → pillar page; delirium vs. dementia and communication → existing posts).

Original list (superseded):

| # | Working title | Main search phrase | Links to |
| --- | --- | --- | --- |
| 1 | Tidlige tegn på demens – dette bør pårørende se etter | tidlige tegn på demens | app, pillar |
| 2 | Bo trygt hjemme-reformen forklart for kommuner og pårørende | bo trygt hjemme reformen | `/for-kommuner/` |
| 3 | GPS til personer med demens: regler, samtykke og etikk | GPS demens | pillar, app |
| 4 | Trygghetsalarm eller trygghetsapp – hva passer best? | trygghetsalarm app | app |
| 5 | Uro og vandring ved demens – årsaker og hva som hjelper | vandring demens | app, pillar |
| 6 | Pårørende til en person med demens: råd for å orke hverdagen | pårørende demens | app |
| 7 | Delirium eller demens? Slik ser du forskjellen | delirium eller demens | existing delirium post |
| 8 | Alzheimers sykdom: stadier og forløp | alzheimers stadier | Alzheimer blood test post |
| 9 | Velferdsteknologi i kommunen – slik lykkes innføringen | innføring velferdsteknologi | `/for-kommuner/` |
| 10 | Sjekkliste: velge lokaliseringsteknologi i kommunen | lokaliseringsteknologi kommune | `/for-kommuner/` |
| 11 | Tilrettelegging av boligen ved demens – sjekkliste | tilrettelegging bolig demens | `/boligtilpasning/` |
| 12 | Brannsikkerhet hjemme ved kognitiv svikt | brannsikkerhet demens | `/kompetanseportalen/` |
| 13 | Ernæring og underernæring ved demens | ernæring demens | `/kompetanseportalen/` |
| 14 | Samtykkekompetanse og velferdsteknologi | samtykkekompetanse demens | pillar |
| 15 | Yngre personer med demens | yngre personer med demens | app |
| 16 | Søvnproblemer og nattlig uro ved demens | nattlig uro demens | app |
| 17 | Korte læringsdrypp i hjemmetjenesten – slik fungerer det | kompetanseheving hjemmetjenesten | `/kompetanseportalen/` |
| 18 | Demensplan: hva staten og kommunene har lovet | demensplan | `/for-kommuner/` |
| 19 | Slik snakker du med en person med demens | snakke med person med demens | existing communication post |
| 20 | Demensvennlig samfunn – hva kan hver enkelt gjøre? | demensvennlig samfunn | home |

Seasonal: publish Kompetanseportalen / fagjulekalender content in **October–November**, so it is indexed before December.

---

## 7. Phase 4 – authority and local presence (ongoing from week 2)

### Local SEO (Oslo + Norway)
- **Google Business Profile** (Google Bedriftsprofil): category close to the services, address Kristian Bogneruds vei 43, 0956 Oslo, phone, website, opening hours, photos, services, and regular posts. Ask real customers for reviews (never buy or write them).
- **Bing Places** and **Apple Business Connect** with the same details.
- **Same name, address and phone (NAP) everywhere**: "Bo Konsept AS, Kristian Bogneruds vei 43, 0956 Oslo, +47 458 07 438". Check and update Brønnøysundregistrene (website field), Proff.no, Gulesider.no, 1881.no, LinkedIn and Facebook.

### Links and mentions (quality, not quantity)
- **Own properties:** Google Play and App Store listings, `fagjulekalender.bokonseptas.no` and `portal.bokonseptas.no` all link to the main site with the brand name.
- **Expert articles:** an op-ed (kronikk) or professional article by the team's health professionals in trade media such as Sykepleien, Dagens Medisin or Kommunal Rapport, with a link to the site.
- **Partners and customers:** municipalities, care services, dementia associations (local branches of Nasjonalforeningen for folkehelsen), schools of nursing. Ask partners to link to the relevant page.
- **Events:** talks or stands at dementia and welfare-technology conferences (for example Demensdagene by Aldring og helse) – these usually come with a speaker page link.
- **Data worth citing:** a small survey (for example of family carers or home-care staff) published as an article gives journalists and other sites a reason to link.
- **Avoid:** bought links, link networks, mass directory submissions, AI-spun guest posts. They risk a Google penalty.

### AI search (Google AI Overviews, ChatGPT, Copilot, Perplexity)
- The steps above already cover most of it: clear facts, named experts, structured data, Bing indexing, consistent company details.
- Keep `robots.txt` open to AI crawlers unless the owner decides otherwise (decision 9.8).
- Optional, low effort: a `/llms.txt` file that lists the main pages with one-line descriptions.

---

## 8. Phase 5 – Europe (month 3 onwards, after phase 1–2 are done)

Ranking in Norway does not carry over to other countries: each country searches in its own language, and `.no` is treated by Google as a Norwegian site.

1. **Decide the markets** (decision 9.5): where is Bo Trygt Hjemme available in the app stores, who would buy it, and who gives support in that language?
2. **English first**, in `/en/` on the same domain:
   - `/en/` (company), `/en/bo-trygt-hjemme/` (app), `/en/bo-trygt-hjemme/guide/`, `/en/bo-trygt-hjemme/privacy/`. The English texts already exist in `HomeMain.tsx`, `content/bth/guide.json` and the privacy page.
   - The existing Norwegian addresses stay exactly as they are and then show only Norwegian text; the NO/EN switch becomes a link between the two addresses (keep `?lang=en` working by sending it to the English page).
   - `hreflang` on both versions: `nb` ↔ `en`, plus `x-default`; `og:locale` `nb_NO` / `en_GB`; `inLanguage` in structured data.
3. **More languages only with native-quality text and a real market** (for example Swedish or Danish for the Nordics, German for DACH). Machine translation without review hurts more than it helps.
4. **Domain:** if Europe becomes a main market, consider a `.com` (or `.eu`) for the international pages, because `.no` is tied to Norway. Not needed for the first English pages.
5. Europe-specific content: welfare technology in Norway as a reference case, GDPR and EU data storage as selling points, English versions of the strongest articles.

---

## 9. Decisions and input needed from the owner

Claude should not start the tasks marked here until the owner has answered.

| # | Decision / input | Needed for |
| --- | --- | --- |
| 9.1 | Approve the new titles and descriptions in 1.5 (or give your own) | 1.5 |
| 9.2 | Approve fixing text errors: the wrong excerpt on the Alzheimer post (P8), the delirium description, and the known typos kept from WordPress (for example "bidratil" in the About section) | 1.5, 6 |
| 9.3 | Approve the batch of new pages in section 5 and the new links on the home page, menu and footer | 2.x |
| 9.4 | Team details for "Om oss" and authors (names, roles, qualifications, photos, consent) | 2.1, 2.6, 1.4 |
| 9.5 | Which European countries, and whether a `.com` domain is an option | 8 |
| 9.6 | Price of Bo Trygt Hjemme and the countries it is available in | 1.4, 8 |
| 9.7 | Who has access to Cloudflare, Hostinger hPanel and the domain's DNS | 1.1, 1.2, 1.9 |
| 9.8 | Analytics tool (Google Analytics 4 needs a consent banner; Plausible, Umami or Cloudflare Web Analytics work without cookies) and whether AI crawlers may read the site | 2.7, 7 |
| 9.9 | How many articles a month the team can write | 6 |
| 9.10 | Social media profile URLs (LinkedIn, Facebook, YouTube, Instagram) | 1.4 |

---

## 10. Timeline

| When | What |
| --- | --- |
| Week 1 | 1.1 setup check, 1.2 redirects, 1.9 Search Console and Bing, baseline numbers |
| Week 2 | 1.3–1.8 technical and on-page fixes; Google Business Profile; directory clean-up |
| Week 3–6 | Phase 2 pages (Om oss, three service pages, For kommuner, pillar page, legal pages, authors); improve the four existing posts |
| Month 2–6 | 2–4 articles a month; one expert article in trade media per quarter; partner links |
| Month 3+ | English pages for Bo Trygt Hjemme and the company (phase 5) |
| Monthly | Report (section 11) and adjust: improve pages that sit in positions 5–20, they are closest to page one |

---

## 11. Measuring progress

Monthly, from Google Search Console (and Bing Webmaster Tools):

| Measure | Where | Target |
| --- | --- | --- |
| Clicks and impressions from Norway | GSC → Performance, country Norway | Steady month-on-month growth |
| Average position for the 20–30 main search phrases (section 3) | GSC (filter by query) or a rank tracker | Brand terms #1; service terms on page one within 6 months |
| Indexed pages | GSC → Pages | All sitemap pages indexed, no "Not found" for old addresses |
| Core Web Vitals | GSC → Core Web Vitals | All URLs "Good" |
| Contact form messages and phone calls from the site | Analytics events / count of emails | Growing |
| App store visits from the site | Store console referrals / link clicks | Growing |
| Links from other sites | GSC → Links | New links from relevant Norwegian sites every quarter |

---

## 12. Task checklist

- [x] 1.1 Find out how Hostinger serves the site (redirects read from the build; confirm the start command in hPanel)
- [x] 1.2 Redirects: www → non-www, old WordPress addresses (`next.config.mjs` + `public/.htaccess`, tested locally)
- [x] 1.3 Sitemap with real dates
- [x] 1.4 Structured data (Organization, WebSite, BreadcrumbList, BlogPosting, MobileApplication, Service, AboutPage, Article, FAQPage)
- [ ] 1.4 still open: `sameAs` profiles (`SITE.sameAs` in `src/lib/site.ts`), app price (`offers`), author persons
- [x] 1.5 Titles and descriptions
- [x] 1.6 Home page `<h1>`
- [x] 1.7 JPG share images for posts and pages
- [x] 1.8 Smaller fixes (`poweredByHeader: false`, Open Graph fix). Not done: `lang="no"` → `nb` on Bo Trygt Hjemme (its CSS depends on the value; Google ignores the attribute), PageSpeed test after deploy
- [ ] 1.9 Google Search Console, Bing Webmaster Tools, baseline (owner)
- [x] 2.1 Om oss (without team names – add them when the owner provides them)
- [x] 2.2 Boligtilpasning
- [x] 2.3 Kompetanseportalen
- [x] 2.4 For kommuner
- [x] 2.5 Pillar page: lokaliseringsteknologi ved demens
- [ ] 2.6 Authors and bylines (needs names and qualifications)
- [x] 2.7 Privacy and cookie pages drafted from what the site does – **owner must review before going live**
- [ ] 2.7 still open: cookie consent for Tawk.to, YouTube and Google Maps; Bruksvilkår, Samsvarsoversikt, Personverngrunnlag pages
- [x] 2.8 FAQ sections on pages
- [x] Improve the four existing articles (meta, headings, wrong excerpt, call-to-action box)
- [ ] The Alzheimer post largely repeats a forskning.no article (Bård Amundsen, 15.04.2025): rewrite it in your own words, or Google treats it as a copy
- [x] Article briefs (`docs/content-briefs.md`)
- [ ] Article plan running (2–4 a month, owner)
- [ ] Google Business Profile, Bing Places, Apple Business Connect (owner)
- [ ] Directory and NAP clean-up (owner)
- [ ] English pages (phase 5)
