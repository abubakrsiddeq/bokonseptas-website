import manifest from "@/generated/images.json";

export type ImageInfo = { width: number; height: number; blur: string };

const images = manifest as Record<string, ImageInfo>;

// Must match images.deviceSizes + images.imageSizes in next.config.ts
export const IMAGE_WIDTHS = [64, 128, 256, 384, 640, 828, 1200, 1920];

export function getImage(src: string): ImageInfo {
  const info = images[src];
  if (!info) {
    throw new Error(
      `Unknown image "${src}". Put the file in assets/img and run "npm run images".`,
    );
  }
  return info;
}

export function webpSrc(src: string, width: number) {
  return src.replace(/\.(png|jpe?g|webp)$/i, `-${width}.webp`);
}

// 1200×630 JPG share image made by scripts/optimize-images.mjs (not for bth/ images)
export function ogSrc(src: string) {
  return src.replace(/\.(png|jpe?g|webp)$/i, "-og.jpg");
}

// srcset for plain <img> tags (used inside Markdown content)
export function srcSet(src: string) {
  const { width } = getImage(src);
  const widths = IMAGE_WIDTHS.filter((w) => w >= 256 && w <= Math.max(width, 256));
  return widths.map((w) => `${webpSrc(src, w)} ${Math.min(w, width)}w`).join(", ");
}
