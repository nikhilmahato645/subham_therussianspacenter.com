"use client";

import { useEffect, useState } from "react";
import CircularCarousel from "../components/CircularCarousel/CircularCarousel";
import type { HomePhoto } from "./media";
import s from "./Home.module.css";

/**
 * Hero photo ring (React Bits Circular Carousel). On wide screens the photos
 * stand on a 3D cylinder; on phones a 20-photo cylinder would shrink each card
 * to a sliver, so the ring is viewed from inside ("panorama") instead.
 */
export default function HeroCarousel({ photos }: { photos: HomePhoto[] }) {
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const q = window.matchMedia("(max-width: 640px)");
    const update = () => setNarrow(q.matches);
    update();
    q.addEventListener("change", update);
    return () => q.removeEventListener("change", update);
  }, []);

  return (
    <div className={s.heroRing}>
      <CircularCarousel
        items={photos.map((p) => ({ src: p.src, alt: p.alt }))}
        preset={narrow ? "panorama" : "cylinder"}
        intro="rise"
        cardWidth={narrow ? 120 : 170}
        aspectRatio={3 / 4}
        gap={narrow ? 10 : 16}
        autoplay="drift"
        speed={10}
        fadeColor="#050b20"
        depthFade={0.6}
        cornerRadius={2}
        parallax={0.2}
      />
    </div>
  );
}
