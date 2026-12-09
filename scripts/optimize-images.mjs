// Builds responsive WebP versions of every image in assets/img into public/img,
// plus a manifest (width, height, blur placeholder) that <Img> reads at build time.
//
// Runs automatically before `npm run dev` and `npm run build`.
// Add a new image: drop it in assets/img/<folder>/ and reference it as
// "/img/<folder>/<file>" in code or Markdown.

import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "assets/img");
const OUT = path.join(ROOT, "public/img");
const MANIFEST = path.join(ROOT, "src/generated/images.json");

// Must match images.deviceSizes + images.imageSizes in next.config.ts
const WIDTHS = [64, 128, 256, 384, 640, 828, 1200, 1920];
const EXT = /\.(png|jpe?g|webp)$/i;

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((e) => {
      const p = path.join(dir, e.name);
      return e.isDirectory() ? walk(p) : EXT.test(e.name) ? [p] : [];
    }),
  );
  return files.flat();
}

async function isFresh(src, out) {
  try {
    const [a, b] = await Promise.all([stat(src), stat(out)]);
    return b.mtimeMs >= a.mtimeMs;
  } catch {
    return false;
  }
}

async function main() {
  const files = (await walk(SRC)).filter((f) => !/-source\.png$/.test(f));
  const manifest = {};
  let written = 0;

  for (const file of files) {
    const rel = path.relative(SRC, file).split(path.sep).join("/");
    const key = `/img/${rel}`;
    const base = rel.replace(EXT, "");
    const img = sharp(file);
    const meta = await img.metadata();

    for (const w of WIDTHS) {
      const out = path.join(OUT, `${base}-${w}.webp`);
      if (await isFresh(file, out)) continue;
      await mkdir(path.dirname(out), { recursive: true });
      await sharp(file)
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: 78, effort: 5 })
        .toFile(out);
      written++;
    }

    // Share image (Open Graph) for posts and pages: 1200×630 JPG, because
    // not every platform shows WebP link previews (LinkedIn, older apps).
    if (!rel.startsWith("bth/")) {
      const og = path.join(OUT, `${base}-og.jpg`);
      if (!(await isFresh(file, og))) {
        await mkdir(path.dirname(og), { recursive: true });
        await sharp(file)
          .resize(1200, 630, { fit: "cover", position: "attention" })
          .flatten({ background: "#ffffff" })
          .jpeg({ quality: 82, mozjpeg: true })
          .toFile(og);
        written++;
      }
    }

    const blur = await sharp(file).resize({ width: 16 }).webp({ quality: 40 }).toBuffer();
    manifest[key] = {
      width: meta.width,
      height: meta.height,
      blur: `data:image/webp;base64,${blur.toString("base64")}`,
    };
  }

  // Favicons and touch icons
  const icons = [
    ["site/icon-source.png", "brand/icon-32.png", 32],
    ["site/icon-source.png", "brand/icon-192.png", 192],
    ["site/icon-source.png", "brand/icon-512.png", 512],
    ["site/icon-source.png", "brand/apple-touch-icon.png", 180],
    ["bth/favicon-source.png", "brand/bth-icon-32.png", 32],
    ["bth/favicon-source.png", "brand/bth-icon-192.png", 192],
    ["bth/favicon-source.png", "brand/bth-apple-touch-icon.png", 180],
  ];
  for (const [from, to, size] of icons) {
    const src = path.join(SRC, from);
    const out = path.join(ROOT, "public", to);
    if (await isFresh(src, out)) continue;
    await mkdir(path.dirname(out), { recursive: true });
    await sharp(src).resize(size, size).png({ compressionLevel: 9 }).toFile(out);
    written++;
  }
  // Social preview image (Open Graph) for the main site
  const og = path.join(ROOT, "public/brand/og-image.jpg");
  if (!(await isFresh(path.join(SRC, "site/logo.png"), og))) {
    await sharp({
      create: { width: 1200, height: 630, channels: 3, background: "#FCF8F7" },
    })
      .composite([
        {
          input: await sharp(path.join(SRC, "site/logo.png")).resize({ width: 900 }).toBuffer(),
          gravity: "center",
        },
      ])
      .jpeg({ quality: 86 })
      .toFile(og);
    written++;
  }

  // Share image for the Bo Trygt Hjemme pages: app icon + name on the app's teal
  const bthOg = path.join(ROOT, "public/brand/bth-og-image.jpg");
  if (!(await isFresh(path.join(SRC, "bth/app-logo.png"), bthOg))) {
    const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#058B8C"/><stop offset=".55" stop-color="#006A69"/><stop offset="1" stop-color="#0A4D52"/>
        </linearGradient>
        <radialGradient id="r" cx="1" cy="0" r=".7"><stop offset="0" stop-color="#73D6D5" stop-opacity=".45"/><stop offset="1" stop-color="#73D6D5" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#g)"/><rect width="1200" height="630" fill="url(#r)"/>
      <text x="600" y="470" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="68" font-weight="700" fill="#fff">Bo Trygt Hjemme</text>
      <text x="600" y="530" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="32" fill="#C9ECEA">Trygghet i hverdagen</text>
    </svg>`);
    const r = 48;
    const mask = Buffer.from(`<svg width="220" height="220"><rect width="220" height="220" rx="${r}" ry="${r}"/></svg>`);
    const icon = await sharp(path.join(SRC, "bth/app-logo.png"))
      .resize(220, 220)
      .composite([{ input: mask, blend: "dest-in" }])
      .png()
      .toBuffer();
    await sharp(bg)
      .composite([{ input: icon, top: 120, left: 490 }])
      .jpeg({ quality: 86 })
      .toFile(bthOg);
    written++;
  }

  await mkdir(path.dirname(MANIFEST), { recursive: true });
  const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
  await writeFile(MANIFEST, JSON.stringify(sorted, null, 2) + "\n");
  console.log(`images: ${files.length} sources, ${written} files written`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
