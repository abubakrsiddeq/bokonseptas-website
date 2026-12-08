import Image, { type ImageProps } from "next/image";
import { getImage } from "@/lib/images";

type Props = Omit<ImageProps, "src" | "width" | "height" | "placeholder" | "blurDataURL"> & {
  /** Path like "/img/site/hero.png" (file lives in assets/img/site/hero.png) */
  src: string;
  /** Show a blurred preview while the image loads (good for photos) */
  blur?: boolean;
  /** Display size. Leave out to use the file's own size; give one side to keep the aspect ratio. */
  width?: number;
  height?: number;
};

// next/image with width, height and blur placeholder filled in from the build manifest.
export function Img({ src, blur = false, alt, width, height, ...rest }: Props) {
  const info = getImage(src);
  const w = width ?? (height ? Math.round((height * info.width) / info.height) : info.width);
  const h = height ?? (width ? Math.round((width * info.height) / info.width) : info.height);
  return (
    <Image
      src={src}
      width={w}
      height={h}
      alt={alt}
      {...(blur ? { placeholder: "blur" as const, blurDataURL: info.blur } : {})}
      {...rest}
    />
  );
}
