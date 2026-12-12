"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import s from "./Home.module.css";

/**
 * Horizontal, snap-scrolling card row with razorpay's round arrow buttons.
 * Cards stay in normal HTML (crawlable); the arrows only appear when there
 * is more to scroll in that direction.
 */
export default function CardScroller({ children, label }: { children: React.ReactNode; label: string }) {
  const ref = useRef<HTMLUListElement>(null);
  // Both arrows start hidden and appear only once the row has been measured.
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      setAtStart(el.scrollLeft < 8);
      setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, []);

  const step = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector("li");
    const w = card ? card.getBoundingClientRect().width + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * w, behavior: "smooth" });
  };

  return (
    <div className={s.scroller}>
      <ul ref={ref} className={s.track} aria-label={label}>
        {children}
      </ul>
      {!atStart ? (
        <button type="button" className={`${s.scrollBtn} ${s.scrollPrev}`} onClick={() => step(-1)} aria-label="Scroll back">
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
      ) : null}
      {!atEnd ? (
        <button type="button" className={`${s.scrollBtn} ${s.scrollNext}`} onClick={() => step(1)} aria-label="Scroll for more">
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
