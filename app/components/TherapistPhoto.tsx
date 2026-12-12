"use client";

import { useEffect, useRef, useState } from "react";
import { UserRound } from "lucide-react";
import s from "./Therapist.module.css";

/** Shown in place of any therapist photo that is missing. */
const FALLBACK_PHOTO = "/therapist/image1.webp";

type Props = { name: string; image: string; alt?: string; priority?: boolean };

/**
 * Therapist photo. A missing file falls back to image1.webp; if that is also
 * missing, a placeholder icon is shown.
 */
export default function TherapistPhoto({ name, image, alt, priority = false }: Props) {
  const ref = useRef<HTMLImageElement>(null);
  const [src, setSrc] = useState(image);
  const [failed, setFailed] = useState(false);

  const onFail = () => {
    if (src !== FALLBACK_PHOTO) setSrc(FALLBACK_PHOTO);
    else setFailed(true);
  };

  // The image may already have failed before React hydrated and attached onError.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) onFail();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  if (failed) {
    return (
      <div className={s.placeholder} role="img" aria-label={`Photo of ${name} coming soon`}>
        <UserRound size={64} strokeWidth={1.3} aria-hidden="true" />
        <span>therussianspacenter</span>
      </div>
    );
  }

  return (
    <img
      ref={ref}
      src={src}
      alt={alt ?? `${name}, therapist at The Russian Spa Center`}
      width={600}
      height={800}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      onError={onFail}
    />
  );
}
