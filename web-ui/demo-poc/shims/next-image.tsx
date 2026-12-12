import type { ImgHTMLAttributes } from "react";

type StaticImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  src: string | { src: string };
  unoptimized?: boolean;
  fill?: boolean;
  priority?: boolean;
};

export default function StaticImage({ src, unoptimized, fill, priority, style, ...props }: StaticImageProps) {
  const resolved = typeof src === "string" ? src : src.src;
  void unoptimized;
  void priority;
  // The standalone archive intentionally uses the browser's native image loader.
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  return <img {...props} src={resolved} style={fill ? { position: "absolute", inset: 0, width: "100%", height: "100%", ...style } : style} />;
}
