import type { Photo } from "@/content/site";

type Props = {
  photo: Photo;
  sizes: string;
  className?: string;
  priority?: boolean;
  style?: React.CSSProperties;
};

/** Imagem responsiva com srcset WebP e lazy loading nativo. */
export function Img({ photo, sizes, className, priority = false, style }: Props) {
  const srcSet = photo.widths.map((w) => `/images/${photo.src}-${w}.webp ${w}w`).join(", ");
  const largest = photo.widths[photo.widths.length - 1];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/images/${photo.src}-${largest}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
      className={className}
      style={style}
    />
  );
}
