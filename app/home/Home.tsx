import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import Img from "../components/Img";
import Icon from "../components/Icon";
import Photo from "../components/Photo";
import SectionHead from "../components/SectionHead";
import PriceList from "../components/PriceList";
import Reviews from "../components/Reviews";
import AreaGrid from "../components/AreaGrid";
import Faq from "../components/Faq";
import CtaBand from "../components/CtaBand";
import MapCard from "../components/MapCard";
import RichText from "../components/RichText";
import { AREA_INDEX } from "../lib/location";
import { SERVICES } from "../lib/services";
import { GOOGLE_REVIEW_COUNT, STATS, WHATSAPP_URL, waLink } from "../lib/site";
import BannerCarousel from "./BannerCarousel";
import CardScroller from "./CardScroller";
import Chooser from "./Chooser";
import HeroCarousel from "./HeroCarousel";
import JumpSelect from "./JumpSelect";
import Therapists from "./Therapists";
import { HOTELS } from "./hotels";
import { GALLERY } from "./media";
import {
  BANNERS,
  CHOOSER,
  GUIDE,
  HERO_PHOTOS,
  HOME_FAQS,
  HOTELS_NEARBY,
  STEPS,
  TAB_PANELS,
  WHY_US,
} from "./data";
import s from "./Home.module.css";

export default function Home() {
  const chooserOptions = CHOOSER.map((c) => {
    const svc = SERVICES[c.pick];
    return {
      id: c.id,
      icon: c.icon,
      feel: c.feel,
      name: svc.name,
      why: c.why,
      duration: svc.duration,
      pressure: svc.pressure,
      photo: c.photo,
      bookHref: waLink(`Hi The Russian Spa Center, I'd like to book a ${svc.name}.`),
    };
  });
  const happyGuests = STATS.find((st) => st.label === "Happy guests");
  const locationOptions = AREA_INDEX.map((a) => ({ label: a.label, href: a.path }));

  return (
    <>
      {/* ================= HERO ================= */}
      <div className={s.dark}>
      <section className={s.hero}>
        <div className={`container ${s.heroCopy}`}>
        <JumpSelect
          button
          options={locationOptions}
          label="Choose a spa location"
          placeholder="Spa in Mahipalpur – Browse location"
          className="rise"
        />
        <h1 className={`${s.heroTitle} rise`}>
          <span>Best Russian Spa in Mahipalpur</span> &amp; Body Massage in Aerocity
        </h1>
        <HeroCarousel photos={HERO_PHOTOS} />
        <p className={`${s.heroTags} rise rise-2`}>
          <span>Full Body Massage</span>&nbsp;<i>|</i> <span>Russian Spa</span>&nbsp;<i>|</i> <span>Couple Spa</span>
          &nbsp;<i>|</i> <span>Hotel &amp; Home Spa</span>
        </p>
        <p className={`${s.heroLead} rise rise-3`}>
          Looking for a spa in Mahipalpur? Get a full body massage or Russian massage from certified Russian &amp;
          Indian therapists — private rooms, fresh linen, minutes from Aerocity and IGI Airport, any hour of the day or night.
        </p>
        <ul className={`${s.heroTrust} rise rise-3`}>
          <li>
            <span className={s.gBadge} aria-hidden="true">
              G
            </span>
            <span>
              <strong>{GOOGLE_REVIEW_COUNT}</strong> Google reviews
            </span>
          </li>
          <li>
            <span>
              <strong>10+</strong> years of experience
            </span>
          </li>
          <li>
            <span>
              <strong>Private</strong> rooms only
            </span>
          </li>
        </ul>
        </div>
      </section>

      {/* ================= PROXIMITY STRIP ================= */}
      <section className={s.strip} aria-labelledby="near-title">
        <p id="near-title" className={s.stripTitle}>
          Minutes from Aerocity&apos;s hotels, offices and the airport
        </p>
        <div className={s.marquee}>
          <ul className={s.marqueeTrack}>
            {HOTELS_NEARBY.map((h) => (
              <li key={h}>
                {h}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= THERAPISTS ================= */}
      <Therapists />

      {/* ================= HOTEL OUTLETS ================= */}
      <section className={s.hotels} aria-labelledby="hotels-title">
        <div className="container">
          <div className="shead shead--center">
            <p className="eyebrow">Luxury treatment with 5-star outlets</p>
            <h2 id="hotels-title" className="shead__title">
              Our <span className="hl">hotel outlets</span>
            </h2>
          </div>
          <ul className={s.hotelGrid}>
            {HOTELS.map((h) => (
              <li key={h.name} className={s.hotelCard}>
                <div className={s.hotelBody}>
                  <h3>{h.name}</h3>
                  <p className={s.hotelArea}>{h.area}</p>
                  <p>{h.text}</p>
                  <a
                    className="btn btn--white btn--sm"
                    href={waLink(`Hi The Russian Spa Center, I'd like to book a Russian spa session at ${h.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Book now at ${h.name}`}
                  >
                    Book now <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </div>
                <div className={s.hotelImg}>
                  <img src={h.image} alt={h.alt} width={900} height={600} loading="lazy" decoding="async" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= DARK BANNER CAROUSEL ================= */}
      <section className={s.bannerSection} aria-label="Highlights">
        <div className="container">
          <BannerCarousel slides={BANNERS} />
        </div>
      </section>

      {/* ================= STATEMENT + STACKED PANELS ================= */}
      <section id="services" className={s.services}>
        <div className="container">
          <h2 className={s.statement}>
            The all-in-one <span>spa in Mahipalpur</span> &amp; Aerocity you&apos;ve been looking for
          </h2>
          <p className={s.statementLead}>
            Body massage in Mahipalpur and Russian spa in Aerocity — every treatment in a private room, with a certified
            therapist and exactly the pressure you ask for. Most massages run 60, 90 or 120 minutes.
          </p>
        </div>

        <div className={`container ${s.stack}`}>
          {TAB_PANELS.map((panel) => (
            <div key={panel.id} className={s.stackItem}>
              <span id={panel.id} className={s.anchor} aria-hidden="true" />
              <article className={s.panelCard} aria-labelledby={`${panel.id}-title`}>
                <div className={s.panelHead}>
                  <div>
                    <h2 id={`${panel.id}-title`}>{panel.title}</h2>
                    <p>{panel.intro}</p>
                  </div>
                  <a
                    href={waLink(`Hi The Russian Spa Center, I'd like to book: ${panel.tab}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline btn--sm"
                  >
                    Ask on WhatsApp
                  </a>
                </div>
                <nav className={s.subtabs} aria-label={`${panel.tab} by area`}>
                  <span className={s.subtabOn}>Top treatments</span>
                  {panel.links.map((l) => (
                    <Link key={l.label} href={l.href}>
                      {l.label}
                    </Link>
                  ))}
                </nav>
                <CardScroller label={`${panel.tab} treatments`}>
                  {panel.cards.map((c) => (
                    <li key={c.title} className={s.tcard}>
                      <div className={s.tcardImg}>
                        <Photo photo={c.photo} sizes="(max-width: 640px) 80vw, 300px" />
                        <span className={s.tcardTag}>{c.tag}</span>
                      </div>
                      <div className={s.tcardBody}>
                        <h3>{c.title}</h3>
                        <p>{c.text}</p>
                        <div className={s.tcardFoot}>
                          <span>{c.meta}</span>
                          <a href={waLink(c.ask)} target="_blank" rel="noopener noreferrer">
                            Book <ArrowRight size={15} aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </li>
                  ))}
                </CardScroller>
              </article>
            </div>
          ))}
        </div>
      </section>

      {/* ================= WHICH MASSAGE IS RIGHT FOR YOU ================= */}
      <section className="section section--soft" aria-labelledby="choose-title">
        <div className="container">
          <div className="shead shead--center">
            <p className="eyebrow">Not sure what to book?</p>
            <h2 id="choose-title" className="shead__title">
              Which massage is <span className="hl">right for you?</span>
            </h2>
            <p className="shead__intro">Tell us how you feel today — we&apos;ll match you with the treatment our therapists would choose.</p>
          </div>
          <div>
            <Chooser options={chooserOptions} />
          </div>
        </div>
      </section>

      {/* ================= GALLERY (razorpay's "grows with you") + STATS ================= */}
      <section className={s.gallerySection} aria-labelledby="gallery-title">
        <div className={`container ${s.galleryHead}`}>
          <h2 id="gallery-title">
            Relax the way <span className="hl">you</span> like!
          </h2>
          {happyGuests ? (
            <p className={s.galleryCount}>
              {happyGuests.value} Happy guests
            </p>
          ) : null}
        </div>
        <div className={s.gallery}>
          <ul className={s.galleryTrack}>
            {GALLERY.map((g) => {
              return (
                <li key={g.src} className={s.gItem}>
                  <a href={g.href}>
                    <Photo photo={g} sizes="300px" />
                    <span className={s.gLabel}>
                      <strong>{g.mood}</strong>
                      {g.book}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="container">
          <dl className={s.stats}>
            {STATS.map((st) => (
              <div key={st.label}>
                <dt>{st.label}</dt>
                <dd>
                  {st.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ================= WHY US ================= */}
      <section className="section section--soft">
        <div className="container">
          <div>
            <SectionHead
              eyebrow="Why The Russian Spa Center"
              title={
                <>
                  Everything a good spa should be — <span className="hl">at any hour</span>
                </>
              }
              intro="What guests from the Aerocity hotels, Mahipalpur and the rest of Delhi tell us they come back for."
            />
          </div>
          <div className="features">
            {WHY_US.map((f, i) => (
              <div key={f.title} className="feature">
                <span className="feature__icon">
                  <Icon name={f.icon} />
                </span>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= HOW BOOKING WORKS ================= */}
      <section className="section">
        <div className={`container ${s.howGrid}`}>
          <div className={s.howImg}>
            <Img name="spa-treatment-room-delhi" alt="Private treatment room at The Russian Spa Center, New Delhi" sizes="(max-width: 1024px) 100vw, 520px" />
            <div className={s.howFloat}>
              <span className="dot" />
              <div>
                <strong>Usually confirmed in minutes</strong>
                <span>on WhatsApp, day or night</span>
              </div>
            </div>
          </div>
          <div>
            <SectionHead
              align="left"
              eyebrow="Booking in 3 steps"
              title="From message to massage table in minutes"
              intro="No app, no account, no deposit. Book the way you would message a friend."
            />
            <ol className={s.steps}>
              {STEPS.map((step, i) => (
                <li key={step.title}>
                  <span className={s.stepNo}>{i + 1}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
              <MessageCircle size={17} aria-hidden="true" /> Start on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ================= PRICING ================= */}
      <section id="pricing" className="section section--tint">
        <div className="container">
          <div>
            <SectionHead
              eyebrow="Price list"
              title="Simple, upfront spa prices"
              intro="The price you are quoted is the price you pay — no night surcharge, no hidden extras."
            />
          </div>
          <div>
            <PriceList />
          </div>
        </div>
      </section>

      {/* ================= REVIEWS ================= */}
      <section className="section">
        <div className="container">
          <div>
            <SectionHead
              eyebrow="Guest reviews"
              title={
                <>
                  What our guests say on <span className="hl">Google</span>
                </>
              }
              intro="Real reviews from guests of The Russian Spa Center, shared on our Google Business Profile."
            />
          </div>
          <div>
            <Reviews />
          </div>
        </div>
      </section>

      {/* ================= ABOUT TEASER ================= */}
      <section className="section section--soft">
        <div className={`container ${s.about}`}>
          <div>
            <SectionHead align="left" eyebrow="About us" title="A calm, private spa minutes from the airport" />
            <div className="prose">
              <p>
                The Russian Spa Center gives travellers and Delhi residents a calm, private place to switch off — whether you
                are staying at one of the Aerocity hotels, working at Worldmark, or driving in from South Delhi or
                Gurgaon.
              </p>
              <p>
                Our menu runs from relaxing full body and Swedish massage to deep tissue, Thai, aromatherapy, hot stone
                and couple sessions, delivered by Russian and Indian therapists who each specialise in their own
                technique. If you have been looking for a trusted Russian spa in Mahipalpur or Aerocity, this is where our
                regulars come.
              </p>
            </div>
            <Link href="/about/" className="btn btn--outline">
              More about us <ArrowRight size={16} aria-hidden="true" className="btn__arrow" />
            </Link>
          </div>
          <div className={s.aboutImgs}>
            <Img name="spa-lounge-robe" alt="Relaxation lounge at The Russian Spa Center" sizes="(max-width: 1024px) 50vw, 300px" />
            <Img name="hot-stones-candles" alt="Hot stones and candles prepared for a spa ritual" sizes="(max-width: 1024px) 50vw, 300px" />
            <Img name="spa-candle-relaxation" alt="Candles and towels in a calm spa room in Aerocity" sizes="(max-width: 1024px) 50vw, 300px" />
            <Img name="couple-massage-aerocity" alt="Couple massage room at The Russian Spa Center" sizes="(max-width: 1024px) 50vw, 300px" />
          </div>
        </div>
      </section>

      {/* ================= LOCATIONS ================= */}
      <section className="section">
        <div className="container">
          <div>
            <SectionHead
              eyebrow="Areas we serve"
              title={
                <>
                  Spa &amp; body massage across <span className="hl">Delhi NCR</span>
                </>
              }
              intro="One spa in Aerocity, plus hotel and home visits. Find the page for your area — with travel times, nearby landmarks and local FAQs."
            />
          </div>
          <div>
            <AreaGrid areas={AREA_INDEX} />
          </div>
        </div>
      </section>

      {/* ================= GUIDE (long-form, answer-first) ================= */}
      <section className="section section--soft">
        <div className={`container ${s.guide}`}>
          <div>
            <SectionHead align="left" eyebrow="Spa guide" title="Russian spa in Mahipalpur & Aerocity: what to know before you book" />
          </div>
          <div className={`${s.guideGrid} rich`}>
            {GUIDE.map((g, i) => (
              <div key={g.heading}>
                <h3>{g.heading}</h3>
                {g.paras.map((p) => (
                  <p key={p.slice(0, 32)}>
                    <RichText text={p} />
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section id="faq" className="section">
        <div className="container">
          <div>
            <SectionHead
              eyebrow="FAQs"
              title="Questions guests ask before booking"
              intro="Quick, straight answers. Anything else — message us on WhatsApp, day or night."
            />
          </div>
          <Faq items={HOME_FAQS} />
          <p className={s.faqMore}>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              Ask us anything on WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </p>
        </div>
      </section>

      {/* ================= VISIT ================= */}
      <section className="section section--soft" aria-label="Location and contact">
        <div className="container">
          <MapCard />
        </div>
      </section>

      <CtaBand />
      </div>
    </>
  );
}
