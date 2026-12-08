// Downloads the Material Symbols Rounded icon font, subset to the names in scripts/bth-icons.txt,
// to public/fonts/bth-icons.woff2 (used by the Bo Trygt Hjemme pages).
// Run after adding a name to bth-icons.txt:  npm run icons:bth
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const names = (await readFile(path.join(ROOT, "scripts/bth-icons.txt"), "utf8"))
  .split(/[\s,]+/)
  .filter(Boolean);
const list = [...new Set(names)].sort().join(","); // Google Fonts wants the names sorted
const cssUrl = `https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,400,0..1,0&icon_names=${list}&display=block`;

// A modern browser user agent makes Google Fonts answer with woff2
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";
const css = await (await fetch(cssUrl, { headers: { "User-Agent": UA } })).text();
const fontUrl = css.match(/url\((https:\/\/fonts\.gstatic\.com[^)]+)\)/)?.[1];
if (!fontUrl) throw new Error(`No font URL in the Google Fonts answer:\n${css}`);
const font = Buffer.from(await (await fetch(fontUrl)).arrayBuffer());
await writeFile(path.join(ROOT, "public/fonts/bth-icons.woff2"), font);
console.log(`bth-icons.woff2: ${names.length} icons, ${(font.length / 1024).toFixed(1)} KB`);
