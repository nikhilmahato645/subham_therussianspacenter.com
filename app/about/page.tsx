import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionHead from "../components/SectionHead";
import Icon, { type IconKey } from "../components/Icon";
import Img from "../components/Img";
import Reviews from "../components/Reviews";
import AreaGrid from "../components/AreaGrid";
import CtaBand from "../components/CtaBand";
import { AREA_INDEX } from "../lib/location";
import { STATS, WHATSAPP_URL, breadcrumbLd, jsonLd, pageMetadata, webPageLd } from "../lib/site";
import s from "./About.module.css";

const TITLE = "About The Russian Spa Center | Russian Spa & Wellness Centre, New Delhi";
const DESCRIPTION =
  "The Russian Spa Center is a professional day spa near IGI Airport, New Delhi: certified Russian & Indian therapists, private rooms and strict hygiene, open 24 hours.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/about/" });

const FOCUS: { icon: IconKey; title: string; text: string }[] = [
  { icon: "leaf", title: "Deep relaxation", text: "Gentle, unhurried therapies that calm the mind and release stress from the whole body." },
  { icon: "activity", title: "Full body focus", text: "Treatments designed to refresh, restore and re-energise — from scalp to feet." },
  { icon: "sparkles", title: "Skin glow", text: "Nourishing scrubs and oils that leave skin soft, smooth and naturally radiant." },
  { icon: "flower", title: "A calm, peaceful setting", text: "Clean, quiet private rooms built for genuine rest — not a busy salon floor." },
];

const STANDARDS: { icon: IconKey; title: string; text: string }[] = [
  {
    icon: "shield",
    title: "Hygiene first",
    text: "Fresh linen and towels for every guest, tables sanitised between sessions, oils dispensed fresh.",
  },
  {
    icon: "lock",
    title: "Privacy always",
    text: "Closed private rooms for every session. Your details are used for your booking and nothing else.",
  },
  {
    icon: "badge",
    title: "Professional only",
    text: "Certified therapists delivering genuine spa and wellness treatments — clear house rules, adults 18+.",
  },
  {
    icon: "wallet",
    title: "Honest pricing",
    text: "A published price list, the rate confirmed before you start, and no night surcharge.",
  },
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            webPageLd({ type: "AboutPage", path: "/about/", name: TITLE, description: DESCRIPTION }),
            breadcrumbLd([{ name: "About us", path: "/about/" }])
          ),
        }}
      />

      <PageHero
        crumb="About us"
        eyebrow="The Russian Spa Center · 10+ years of experience"
        title={
          <>
            About <span className="hl">The Russian Spa Center</span> — your luxury wellness stop near Delhi Airport
          </>
        }
        lead="A professional day spa in the Aerocity hospitality district, built for travellers and Delhi residents who want genuine relaxation, real privacy and therapists who know their craft."
      />

      <section className="section">
        <div className={`container ${s.story}`}>
          <div>
            <SectionHead align="left" eyebrow="Our story" title="A tranquil place in the middle of the city's busiest district" />
            <div className="prose rich">
              <p>
                For everyone wishing to relax, The Russian Spa Center provides a tranquil space in the centre of New Delhi&apos;s
                hospitality district. Whether you are staying at one of the Aerocity hotels or live nearby in{" "}
                <Link href="/spa-in-mahipalpur/">Mahipalpur</Link>, <Link href="/spa-in-dwarka/">Dwarka</Link> or{" "}
                <Link href="/spa-in-gurgaon/">Gurgaon</Link>, our door is open — at any hour.
              </p>
              <p>
                Our menu covers relaxing full body massage, calming Ayurvedic-inspired therapies, Swedish, deep tissue,
                Russian and Balinese massage, hot stone therapy and soothing couple sessions. For something more active,
                our traditional Thai massage combines acupressure with gentle, yoga-style stretches.
              </p>
              <p>
                If you have been searching for a trusted <Link href="/spa-in-aerocity/">spa in Aerocity</Link> or a
                Russian spa near the airport, we are proud to be the place many guests return to — for the quality of
                the treatments, the professional care and the calm atmosphere they mention in their reviews.
              </p>
            </div>
          </div>
          <div className={s.storyImg}>
            <Img name="spa-lounge-friends" alt="Guests relaxing in robes at The Russian Spa Center" sizes="(max-width: 1024px) 100vw, 520px" />
          </div>
        </div>
      </section>

      <section className="section section--dark" aria-label="The Russian Spa Center in numbers">
        <div className="container">
          <dl className={s.stats}>
            {STATS.map((st) => (
              <div key={st.label}>
                <dt>{st.label}</dt>
                <dd>{st.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHead
            eyebrow="What we focus on"
            title="Majestic therapies for body and mind"
            intro="Every treatment on our menu is chosen to serve at least one of these four goals."
          />
          <div className="features features--4">
            {FOCUS.map((f) => (
              <div key={f.title} className="feature">
                <span className="feature__icon">
                  <Icon name={f.icon} />
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className={`container ${s.team}`}>
          <div className={s.teamImg}>
            <Img name="neck-massage-therapist" alt="Certified therapist at The Russian Spa Center" sizes="(max-width: 1024px) 100vw, 520px" />
          </div>
          <div>
            <SectionHead align="left" eyebrow="Our therapists" title="Dedicated experts for your relaxation" />
            <div className="prose">
              <p>
                Our team brings together Russian and Indian therapists, each trained in their own disciplines — the
                classical Russian school, Swedish and deep-tissue technique, Thai stretching, aromatherapy and hot stone
                work. Every therapist starts with a short consultation, adapts pressure as they go and keeps you covered
                and comfortable throughout.
              </p>
              <p>
                Alongside our Aerocity spa, the team serves guests through hotel and home visits across Delhi NCR —
                Aerocity, Mahipalpur, South Delhi, Dwarka, Gurugram and beyond.
              </p>
            </div>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
              <MessageCircle size={17} aria-hidden="true" /> Ask about a therapist
            </a>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHead eyebrow="Our standards" title="The four promises behind every session" />
          <div className="features features--4">
            {STANDARDS.map((f) => (
              <div key={f.title} className="feature">
                <span className="feature__icon">
                  <Icon name={f.icon} />
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className={`container ${s.vision}`}>
          <div className={s.visionCard}>
            <p className="eyebrow">Our vision</p>
            <h2>To be the most trusted spa in Aerocity, New Delhi</h2>
            <p>
              Luxurious, professional treatments that refresh and improve both body and mind — delivered with the same
              care at 3 AM as at 3 PM.
            </p>
          </div>
          <div className={s.visionCard}>
            <p className="eyebrow">Our mission</p>
            <h2>Top hygiene, real privacy and expert hands, every time</h2>
            <p>
              Every guest gets a private room, fresh linen, a certified therapist and an honest price — whether it is
              their first spa visit or their fiftieth.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHead eyebrow="Guest reviews" title="What guests say about us on Google" />
          <Reviews limit={3} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Where we serve" title="Spa & body massage across Delhi NCR" />
          <AreaGrid areas={AREA_INDEX} />
          <p className={s.more}>
            <Link href="/contact/" className="btn btn--ghost">
              Contact & booking <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
