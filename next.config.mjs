// Plain JavaScript on purpose: Hostinger's build server has an old glibc, so
// Next.js falls back to WebAssembly SWC there, and that path fails to load a
// next.config.ts. A .mjs file is imported by Node.js directly.

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export: `npm run build` writes the whole site to ./out,
  // which is uploaded to Hostinger's public_html. No Node.js server needed.
  output: "export",
  // WordPress used /page-name/ URLs, keep them identical.
  trailingSlash: true,
  // No "x-powered-by: Next.js" header when a Next.js server answers.
  poweredByHeader: false,
  images: {
    // Images are pre-built to WebP by scripts/optimize-images.mjs;
    // the loader only picks the right file for each width.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    // Must match WIDTHS in scripts/optimize-images.mjs
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [64, 128, 256, 384],
  },
  experimental: {
    // The app has two root layouts (main site + Bo Trygt Hjemme), so the
    // 404 page is defined once in app/global-not-found.tsx.
    globalNotFound: true,
  },
  // Permanent redirects for www and old WordPress addresses.
  //
  // Hostinger currently answers page requests with a Next.js server (checked
  // 2026-12-09), which reads these rules from the build. They do nothing in the
  // plain static export (`next build` only warns about that), so the same rules
  // are also in public/.htaccess for when out/ is served as static files.
  // Keep the two lists in step.
  redirects() {
    const www = [{ type: "host", value: "www.bokonseptas.no" }];
    return [
      { source: "/", has: www, destination: "https://bokonseptas.no/", permanent: true },
      // pages end in "/", files (rss.xml, images) do not: keep the slash in one hop
      { source: "/:path+/", has: www, destination: "https://bokonseptas.no/:path+/", permanent: true },
      { source: "/:path+", has: www, destination: "https://bokonseptas.no/:path+", permanent: true },
      { source: "/botrygthjemme-2/", destination: "/botrygthjemme/", permanent: true },
      { source: "/:type(category|tag|author)/:path*", destination: "/siste-nytt/", permanent: true },
      { source: "/page/:n(\\d+)/", destination: "/siste-nytt/", permanent: true },
      { source: "/:path*/feed/", destination: "/rss.xml", permanent: true },
      { source: "/:file(sitemap_index|[a-z_-]+-sitemap\\d*)\\.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/:file(wp-sitemap(?:-[a-z0-9-]+)?)\\.xml", destination: "/sitemap.xml", permanent: true },
    ];
  },
  // Tailwind CSS runs through postcss.config.mjs, which both webpack
  // (production build) and Turbopack (next dev) read.
};

export default nextConfig;
