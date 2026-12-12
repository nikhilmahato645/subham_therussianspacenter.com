import { imagePath } from "../lib/images";

/**
 * A site photo: one numbered WebP in /public/images (image1.webp … image50.webp),
 * looked up by its readable key in app/lib/images.ts. Width/height are set so
 * the layout never shifts (CLS).
 *
 * Plain <img> rather than next/image: the site is a static export.
 */
type Props = {
  name: string;
  alt: string;
  sizes?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
};

export default function Img({
  name,
  alt,
  sizes = "(max-width: 768px) 100vw, 50vw",
  width = 1200,
  height = 800,
  priority = false,
  className,
}: Props) {
  return (
    <img
      src={imagePath(name)}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding={priority ? "sync" : "async"}
      className={className}
    />
  );
}
