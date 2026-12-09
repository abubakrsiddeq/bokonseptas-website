# bokonseptas.no

The website of BO KONSEPT AS, rebuilt from WordPress to Next.js. It builds to a fully **static site** (plain HTML, CSS, JS and images) that runs on any Hostinger plan. The contact form is the only server code: one small PHP file.

| Page | Address |
| --- | --- |
| Home | `/` |
| News (all posts) | `/siste-nytt/` |
| Contact | `/kontakt-oss/` |
| Blog posts | `/<post-slug>/` (same addresses as on WordPress) |
| Information pages (Om oss, services, guides, privacy, cookies) | `/<page-slug>/`, from `content/pages/` |
| Bo Trygt Hjemme | `/botrygthjemme/` |
| Bo Trygt Hjemme – user guide | `/botrygthjemme/hvordan-bruke-appen/` |
| Bo Trygt Hjemme – privacy policy | `/botrygthjemme-personvernerklaering/` |
| App password reset (unchanged) | `/botrygthjemme-app/tilbakestill-passord/` |

## Commands

```bash
npm install        # once
npm run dev        # local preview with live reload → http://localhost:3000
npm run build      # builds the finished site into out/
npm run preview    # serves out/ locally → http://localhost:3000
npm run icons:bth  # re-downloads the Bo Trygt Hjemme icon font (after adding an icon)
npm run lint       # code checks
npm run typecheck  # TypeScript checks
```

`dev` and `build` first run `npm run images`, which makes the resized WebP images in `public/img/` and the icons in `public/brand/` from the originals in `assets/img/`. Those two folders are generated, so they are not in git.

## Writing a new blog post

1. Put the main image in `assets/img/blog/`, for example `assets/img/blog/my-post.jpg` (a large JPG or PNG is fine; it gets resized automatically).
2. Create `content/posts/my-post.md`. The file name becomes the address: `bokonseptas.no/my-post/`. Use only lowercase letters, numbers and dashes.
3. Start the file like this, then write the text below it in [Markdown](https://www.markdownguide.org/basic-syntax/):

   ```markdown
   ---
   title: "Title of the post"
   date: "2026-12-24T10:00:00"
   image: "/img/blog/my-post.jpg"
   tags: ["Demens", "Omsorg"]
   excerpt: "One or two sentences for the post card and Google. Optional."
   ---

   First paragraph…

   **Bold heading**

   More text. [A link](https://example.com).
   ```

   Optional fields: `updated` (date of the last edit), `seoTitle`, `seoDescription`, `author` (default "Bo Konsept AS"), `category` (default "BoKonsept"), `draft: true` (hides the post).
4. More pictures inside the text: put them in `assets/img/blog/` and write `![Description](/img/blog/picture.jpg)`.
5. Run `npm run build` and upload (see below). The post shows up on the home page, on `/siste-nytt/`, in `sitemap.xml` and in `rss.xml`.

## Editing an information page

Pages such as `/om-oss/`, `/boligtilpasning/`, `/kompetanseportalen/`, `/for-kommuner/`, `/lokaliseringsteknologi-demens/`, `/personvern/` and `/informasjonskapsler/` are Markdown files in `content/pages/`. The file name is the address, like blog posts. A new file there becomes a new page (and appears in `sitemap.xml`); add a link to it from the menu or footer in `src/lib/site.ts` if needed.

```markdown
---
title: "Heading shown on the page (h1)"
seoTitle: "Title in Google, max ~60 characters"   # optional, default: title
description: "Text in Google results, max 160 characters"
intro: "Short line under the heading"            # optional
updated: "2026-12-09"                            # change this when you change the text
kind: "service"        # page | about | service | article | legal (decides the structured data)
service:               # only for kind: service
  type: "What the service is"
  area: "Oslo"
eyebrow: "Tjeneste"     # optional label above the heading, default from kind
icon: "home"           # optional icon next to the label, default from kind (names below)
image: "/img/site/picture.png"                   # optional, from assets/img, shown beside the heading
imageAlt: "What the picture shows"
summary:               # optional "Kort fortalt" card: beside the heading, or above the text when there is an image
  - "Main point. **Bold** and [links](/kontakt-oss/) work."
highlights:            # optional icon cards
  - icon: "bell"       # an icon name, or a picture such as "/img/site/bred-erfaring.png"
    title: "Card heading"
    text: "One or two sentences."
highlightsTitle: "Heading above the cards"       # optional
related:               # optional "Les også" cards near the end: page or post file names
  - "for-kommuner"
  - "botrygthjemme"    # also: botrygthjemme/hvordan-bruke-appen, botrygthjemme-personvernerklaering, kontakt-oss
cta: "contact"         # box at the end: contact | bth | none
faq:                   # optional questions and answers at the end (also sent to Google)
  - q: "Question?"
    a: "Answer. [Links](/kontakt-oss/) work."
---

Text in Markdown, with `##` headings…

[[highlights]]

More text…
```

- **Highlights:** a line with only `[[highlights]]` puts the cards at that place in the text, two per row. Without it, the cards run across the page under the heading.
- **Table of contents:** a page with three or more `##` headings gets a "På denne siden" list beside the text (a fold-out list on phones). Blog posts get one too.
- **Numbered lists** (`1.`) show as steps, and a `>` quote shows as a highlighted note.
- **Icon names:** alert, award, battery, bell, book, building, bulb, calendar, check, clock, compass, eye, flame, grid, heart, home, laptop, list, lock, mail, message, phone, pin, scale, shield, smartphone, spark, target, users, utensils, video. An unknown name shows a spark.
- **Related:** a file name that does not exist stops the build with a message.

A page and a blog post may not have the same file name; the build stops with a message if they do.

## SEO

The full plan is in `SEO-PLAN.md`; article ideas with outlines are in `docs/content-briefs.md`.

- Every page has its own title, description, canonical address, share image (Open Graph) and structured data (schema.org JSON-LD). The shared parts are in `src/lib/seo.ts` (structured data) and `src/lib/meta.ts` (titles and share images).
- `npm run images` also makes a 1200×630 JPG share image (`*-og.jpg`) for every image outside `assets/img/bth/`; posts and pages use it automatically.
- `sitemap.xml` uses real "last changed" dates: the `updated` field of posts and pages, and the dates at the top of `src/app/sitemap.ts` for the fixed pages. Update those when you change a page.
- **Redirects** (www → bokonseptas.no and old WordPress addresses) are in two places: `next.config.mjs` (used while Hostinger answers with a Next.js server, as it did on 2026-12-09) and `public/.htaccess` (used when `out/` is served as static files). Keep them in step. `next build` warns that redirects do not work with `output: "export"`; that warning is expected.
- After a deploy, test structured data with Google's [Rich Results Test](https://search.google.com/test/rich-results) and submit `https://bokonseptas.no/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Publishing on Hostinger

1. **Back up the WordPress site first** (hPanel → Files → Backups, or download `public_html` and export the database).
2. `npm run build`
3. In hPanel → File Manager → `public_html`:
   - Remove the WordPress files (`wp-admin`, `wp-includes`, the `wp-*.php` files, `index.php`, `xmlrpc.php` and the old `.htaccess`).
   - **Keep** `wp-content/uploads/bo-trygt-hjemme.apk` if the app or anyone links to it (and the `upload-app/` folder only if you still need it – see the warning below).
   - Upload **everything inside** `out/` (including the hidden file `.htaccess`) into `public_html`.
4. hPanel → Security → SSL: make sure the certificate is active and **Force HTTPS** is on.
5. Check the contact form: send a test message and confirm it arrives at post@bokonseptas.no.

`public/.htaccess` (copied to `out/`) sends old WordPress addresses (`/category/…`, `/tag/…`, `/feed/`, `/sitemap_index.xml`, `/botrygthjemme-2/` …) to the right new pages, shows the 404 page, turns on compression and sets cache times.

## Contact form

The form posts to `public/api/contact.php`, which sends the message with PHP `mail()` to **post@bokonseptas.no**. The sender address must be a real mailbox on the domain (`MAIL_FROM` at the top of the file). Spam protection: a hidden honeypot field, a minimum fill-in time and at most 5 messages per hour per visitor.

## Where things are

```
assets/img/          original images (site/, blog/, bth/)
content/posts/       blog posts (Markdown)
content/pages/       information pages (Markdown)
docs/                content briefs for new articles
content/bth/guide.json   texts of the Bo Trygt Hjemme user guide (Norwegian + English)
public/              files copied as-is (contact.php, .htaccess, fonts, app reset page)
scripts/             image optimisation
src/app/(site)/      main site pages (Tailwind CSS, colours in globals.css)
src/app/(bth)/       Bo Trygt Hjemme pages (own design in bth.css)
src/components/      shared, main-site (site/) and Bo Trygt Hjemme (bth/) components
src/lib/site.ts      company details, menus and footer links
```

### Bo Trygt Hjemme pages

- Every text exists in Norwegian and English (`<span data-l="no">` / `<span data-l="en">`). The NO/EN buttons switch language and remember the choice; `?lang=en` in the address opens English.
- The guide texts are in `content/bth/guide.json`; the main page text is in `src/components/bth/HomeMain.tsx`; the privacy policy is in `src/app/(bth)/botrygthjemme-personvernerklaering/page.tsx`.
- **Icons (`<span className="ms">icon_name</span>`)** come from a small self-hosted subset of [Material Symbols Rounded](https://fonts.google.com/icons?icon.style=Rounded) (`public/fonts/bth-icons.woff2`, ~18 KB). To use a new icon, add its name to `scripts/bth-icons.txt` and run `npm run icons:bth`. An icon missing from the subset shows up as its name in capitals.

## Security note

`upload-app/` on the current server lets **anyone** upload a new `bo-trygt-hjemme.apk` – it has no password. Delete it, or protect it (hPanel → Password protect directories) before going live.
