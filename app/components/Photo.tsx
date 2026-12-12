import type { HomePhoto } from "../home/media";

/** A home-page photo (one numbered file in /public/images — see app/lib/images.ts). */
export default function Photo({
  photo,
  priority = false,
  className,
  sizes,
}: {
  photo: HomePhoto;
  priority?: boolean;
  className?: string;
  sizes?: string;
}) {
  return (
    <img
      src={photo.src}
      alt={photo.alt}
      width={photo.w}
      height={photo.h}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding={priority ? "sync" : "async"}
      className={className}
    />
  );
}
