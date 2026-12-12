"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import Photo from "../components/Photo";
import type { BannerSlide } from "./data";
import s from "./Home.module.css";

/** Razorpay's dark, rounded promo banner — photo, floating UI card and dots. */
export default function BannerCarousel({ slides }: { slides: BannerSlide[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = slides.length;

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setI((v) => (v + 1) % n), 6500);
    return () => window.clearInterval(t);
  }, [paused, n]);

  return (
    <div
      className={s.banner}
      aria-roledescription="carousel"
      aria-label="What we offer"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className={s.bSlides}>
        {slides.map((b, k) => (
          <div
            key={b.title}
            className={`${s.bSlide}${k === i ? ` ${s.bSlideOn}` : ""}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${k + 1} of ${n}`}
            aria-hidden={k !== i}
          >
            <div className={s.bCopy}>
              <p className={s.bTitle}>{b.title}</p>
              <p className={s.bText}>{b.text}</p>
              <Link href={b.href} className="btn btn--white" tabIndex={k === i ? 0 : -1}>
                Know more <ArrowRight size={16} aria-hidden="true" className="btn__arrow" />
              </Link>
            </div>
            <div className={s.bVisual}>
              <Photo photo={b.photo} sizes="(max-width: 1024px) 100vw, 560px" className={s.bImg} />
              <div className={s.bUi} aria-hidden="true">
                <p className={s.bUiTitle}>
                  <CircleCheck size={16} /> {b.ui.title}
                </p>
                {b.ui.rows.map(([k2, v]) => (
                  <p key={k2} className={s.bUiRow}>
                    <span>{k2}</span>
                    <strong>{v}</strong>
                  </p>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className={s.bDots} role="tablist" aria-label="Choose slide">
        {slides.map((b, k) => (
          <button
            key={b.title}
            type="button"
            role="tab"
            aria-selected={k === i}
            aria-label={`Slide ${k + 1}`}
            className={k === i ? s.bDotOn : undefined}
            onClick={() => setI(k)}
          />
        ))}
      </div>
    </div>
  );
}
