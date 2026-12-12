import { Check, MessageCircle, Phone, Sparkles } from "lucide-react";
import Breadcrumb from "./Breadcrumb";
import Img from "./Img";
import Icon from "./Icon";
import SectionHead from "./SectionHead";
import ServiceGrid from "./ServiceGrid";
import PriceList from "./PriceList";
import Reviews from "./Reviews";
import AreaGrid from "./AreaGrid";
import Faq from "./Faq";
import MapCard from "./MapCard";
import CtaBand from "./CtaBand";
import RichText from "./RichText";
import { relatedAreas, type LocationContent } from "../lib/location";
import { PHONE_DISPLAY, PHONE_E164, waLink } from "../lib/site";
import s from "./Location.module.css";

/**
 * Shell for an area landing page. Section order follows search intent:
 * answer → why us → body massage → Russian spa → menu → prices → how to get
 * here → in-depth guide → reviews → FAQ → map → other areas.
 */
export default function LocationPage({ c }: { c: LocationContent }) {
  const wa = waLink(`Hi The Russian Spa Center, I'm in ${c.areaName} and would like to book a massage. Please share available slots.`);

  return (
    <>
      {/* ================= HERO ================= */}
      <section className={`hero ${s.hero}`}>
        <div className={`container ${s.heroGrid}`}>
          <div>
            <Breadcrumb items={[{ name: c.breadcrumb }]} />
            <p className={`hero__pill ${s.pill}`}>
              <span className="dot" /> {c.hero.eyebrow}
            </p>
            <h1>
              {c.hero.h1Lead} <span className="hl">{c.hero.h1Highlight}</span>
              {c.hero.h1Tail ?? null}
            </h1>
            {c.hero.lead.map((p) => (
              <p key={p.slice(0, 32)} className="hero__lead">
                {p}
              </p>
            ))}
            <div className="hero__actions">
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--lg">
                <MessageCircle size={18} aria-hidden="true" /> Book on WhatsApp
              </a>
              <a href={`tel:${PHONE_E164}`} className="btn btn--outline-light btn--lg">
                <Phone size={18} aria-hidden="true" /> {PHONE_DISPLAY}
              </a>
            </div>
          </div>

          <div className={s.heroSide}>
            <div className={s.heroPhoto}>
              <Img name={c.hero.image} alt={c.hero.imageAlt} priority sizes="(max-width: 1024px) 90vw, 480px" />
            </div>
            <dl className={s.facts}>
              {c.hero.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ================= QUICK ANSWER (AEO) ================= */}
      <section className={s.answerWrap} aria-labelledby="quick-answer">
        <div className="container">
          <div className={s.answer}>
            <span className={s.answerIcon}>
              <Sparkles size={20} aria-hidden="true" />
            </span>
            <div>
              <h2 id="quick-answer">{c.quickAnswer.q}</h2>
              <p className="rich">
                <RichText text={c.quickAnswer.a} />
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= INTRO + HIGHLIGHTS ================= */}
      <section className="section">
        <div className={`container ${s.split}`}>
          <div>
            <SectionHead align="left" eyebrow={c.intro.eyebrow} title={c.intro.title} />
            <div className="prose rich">
              {c.intro.paras.map((p) => (
                <p key={p.slice(0, 32)}>
                  <RichText text={p} />
                </p>
              ))}
            </div>
          </div>
          <div>
            <h3 className={s.sideTitle}>{c.highlightsTitle}</h3>
            <div className={s.highlights}>
              {c.highlights.map((h) => (
                <div key={h.title} className={s.highlight}>
                  <span className="feature__icon">
                    <Icon name={h.icon} />
                  </span>
                  <div>
                    <h4>{h.title}</h4>
                    <p>{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= BODY MASSAGE ================= */}
      <section className="section section--dark">
        <div className="container">
          <SectionHead tone="dark" eyebrow={c.bodyMassage.eyebrow} title={c.bodyMassage.title} />
          <div className={s.bodyGrid}>
            <div className={`${s.bodyText} rich`}>
              {c.bodyMassage.paras.map((p) => (
                <p key={p.slice(0, 32)}>
                  <RichText text={p} />
                </p>
              ))}
            </div>
            <ul className={s.points}>
              {c.bodyMassage.points.map((pt) => (
                <li key={pt.title}>
                  <span className={s.check}>
                    <Check size={16} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{pt.title}</h3>
                    <p>{pt.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ================= TREATMENTS ================= */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Treatment menu" title={c.treatmentsTitle} intro={c.treatmentsIntro} />
          <ServiceGrid items={c.treatments} area={c.areaName} />
        </div>
      </section>

      {/* ================= RUSSIAN SPA ================= */}
      <section className="section section--soft">
        <div className={`container ${s.russian}`}>
          <div className={s.russianImg}>
            <Img name={c.russianSpa.image} alt={c.russianSpa.imageAlt} sizes="(max-width: 1024px) 100vw, 520px" />
          </div>
          <div>
            <SectionHead align="left" eyebrow={c.russianSpa.eyebrow} title={c.russianSpa.title} />
            <div className="prose rich">
              {c.russianSpa.paras.map((p) => (
                <p key={p.slice(0, 32)}>
                  <RichText text={p} />
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= PRICES ================= */}
      <section className="section section--tint">
        <div className="container">
          <SectionHead
            eyebrow="Price list"
            title={`Spa & massage prices for ${c.areaName}`}
            intro="Same rate card at every hour of the day — no night surcharge, no hidden extras."
          />
          <PriceList area={c.areaName} />
        </div>
      </section>

      {/* ================= NEARBY + GETTING HERE ================= */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Getting here" title={c.nearby.title} intro={c.nearby.intro} />
          <div className={s.nearGrid}>
            <div className={s.table} role="table" aria-label={`Travel times from ${c.areaName}`}>
              <div className={`${s.row} ${s.rowHead}`} role="row">
                <span role="columnheader">From</span>
                <span role="columnheader">Time</span>
                <span role="columnheader">Good to know</span>
              </div>
              {c.nearby.rows.map((r) => (
                <div key={r.place} className={s.row} role="row">
                  <span role="cell">
                    <strong>{r.place}</strong>
                  </span>
                  <span role="cell" className={s.time}>
                    {r.time}
                  </span>
                  <span role="cell">{r.note}</span>
                </div>
              ))}
            </div>
            <div className={s.routes}>
              {c.gettingHere.map((g) => (
                <div key={g.title} className={s.route}>
                  <span className="feature__icon">
                    <Icon name={g.icon} />
                  </span>
                  <h3>{g.title}</h3>
                  <p>{g.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= GUIDE ================= */}
      <section className="section section--soft">
        <div className={`container ${s.guide}`}>
          <SectionHead align="left" eyebrow={c.guide.eyebrow} title={c.guide.title} />
          <p className={s.standfirst}>{c.guide.standfirst}</p>
          <div className={`${s.guideBody} rich`}>
            {c.guide.sections.map((sec) => (
              <div key={sec.heading}>
                <h3>{sec.heading}</h3>
                {sec.paras.map((p) => (
                  <p key={p.slice(0, 32)}>
                    <RichText text={p} />
                  </p>
                ))}
              </div>
            ))}
          </div>
          <aside className={s.takeaways} aria-label="Key takeaways">
            <h3>In short</h3>
            <ul>
              {c.guide.takeaways.map((t) => (
                <li key={t}>
                  <Check size={16} aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* ================= REVIEWS ================= */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Guest reviews" title="What guests say on Google" />
          <Reviews limit={3} />
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="section section--soft">
        <div className="container">
          <SectionHead eyebrow="FAQs" title={`${c.breadcrumb}: frequently asked questions`} />
          <Faq items={c.faqs} />
        </div>
      </section>

      {/* ================= MAP ================= */}
      <section className="section" aria-label="Address and map">
        <div className="container">
          <MapCard title={`Spa near ${c.areaName} — find us`} />
        </div>
      </section>

      {/* ================= OTHER AREAS ================= */}
      <section className="section section--soft">
        <div className="container">
          <SectionHead
            eyebrow="Other areas"
            title="Spa & body massage near you"
            intro="Every area page has its own travel times, landmarks and answers."
          />
          <AreaGrid areas={relatedAreas(c.path)} />
        </div>
      </section>

      <div className="section--soft">
        <CtaBand
          title={`Book a massage from ${c.areaName} tonight`}
          message={`Hi The Russian Spa Center, I'm in ${c.areaName} and would like to book a session.`}
        />
      </div>
    </>
  );
}
