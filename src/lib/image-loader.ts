// Maps "/img/blog/photo.png" + width to the pre-built "/img/blog/photo-640.webp".
// Anything else (external URLs, SVGs) is returned unchanged.
export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (src.startsWith("/img/")) {
    return src.replace(/\.(png|jpe?g|webp)$/i, `-${width}.webp`);
  }
  return src;
}
