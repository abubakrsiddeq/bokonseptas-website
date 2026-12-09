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
  // Tailwind CSS runs through postcss.config.mjs, which both webpack
  // (production build) and Turbopack (next dev) read.
};

export default nextConfig;
