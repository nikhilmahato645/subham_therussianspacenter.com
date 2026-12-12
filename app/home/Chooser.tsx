"use client";

import { useState } from "react";
import { ArrowRight, Clock, Gauge, MessageCircle } from "lucide-react";
import Icon, { type IconKey } from "../components/Icon";
import Photo from "../components/Photo";
import type { HomePhoto } from "./media";
import s from "./Home.module.css";

export type ChooserOption = {
  id: string;
  icon: IconKey;
  feel: string;
  name: string;
  why: string;
  duration: string;
  pressure: string;
  photo: HomePhoto;
  bookHref: string;
};

/**
 * "Which massage is right for you?" — pick how you feel, get a treatment.
 * Every answer is in the HTML (inactive ones are only hidden), so the advice
 * is readable by search engines and works as an answer for AI assistants.
 */
export default function Chooser({ options }: { options: ChooserOption[] }) {
  const [active, setActive] = useState(options[0]?.id);

  return (
    <div className={s.chooser}>
      <div className={s.chooseList} role="tablist" aria-label="How do you feel today?" aria-orientation="vertical">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            role="tab"
            id={`feel-${o.id}`}
            aria-selected={active === o.id}
            aria-controls={`pick-${o.id}`}
            className={`${s.chooseBtn}${active === o.id ? ` ${s.chooseBtnOn}` : ""}`}
            onClick={() => setActive(o.id)}
          >
            <span className={s.chooseIcon}>
              <Icon name={o.icon} size={18} />
            </span>
            {o.feel}
            <ArrowRight size={16} aria-hidden="true" className={s.chooseArrow} />
          </button>
        ))}
      </div>

      <div className={s.choosePanels}>
        {options.map((o) => (
          <div
            key={o.id}
            id={`pick-${o.id}`}
            role="tabpanel"
            aria-labelledby={`feel-${o.id}`}
            hidden={active !== o.id}
            className={s.pick}
          >
            <div className={s.pickImg}>
              <Photo photo={o.photo} sizes="(max-width: 1024px) 100vw, 560px" />
              <span className={s.pickBadge}>We recommend</span>
            </div>
            <div className={s.pickBody}>
              <h3>{o.name}</h3>
              <p>{o.why}</p>
              <ul className={s.pickMeta}>
                <li>
                  <Clock size={15} aria-hidden="true" /> {o.duration}
                </li>
                <li>
                  <Gauge size={15} aria-hidden="true" /> {o.pressure}
                </li>
              </ul>
              <a href={o.bookHref} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
                <MessageCircle size={16} aria-hidden="true" /> Book {o.name.toLowerCase()}
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
