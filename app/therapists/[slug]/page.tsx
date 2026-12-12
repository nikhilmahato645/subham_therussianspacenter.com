import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb";
import CtaBand from "../../components/CtaBand";
import Faq from "../../components/Faq";
import TherapistCard from "../../components/TherapistCard";
import TherapistPhoto from "../../components/TherapistPhoto";
import { AREA_INDEX } from "../../lib/location";
import {
  ADDRESS_ONE_LINE,
  DIRECTIONS_URL,
  HOURS_LABEL,
  PHONE_E164,
  SITE_URL,
  jsonLd,
  pageMetadata,
  waLink,
} from "../../lib/site";
import {
  THERAPISTS,
  THERAPISTS_PATH,
  formatMinutes,
  formatRate,
  getTherapist,
  otherTherapists,
  therapistLd,
} from "../../lib/therapists";
import s from "../../components/Therapist.module.css";

/** One static page per therapist in therapists.json; any other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return THERAPISTS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/therapists/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const t = getTherapist(slug);
  if (!t) return {};
  const base = pageMetadata({
    title: t.seoTitle,
    description: t.seoDescription,
    path: t.path,
    keywords: [
      t.name,
      ...t.expertise.map((e) => `${e} in Aerocity`),
      `${t.expertise[0]} near IGI Airport`,
      `${t.role} Delhi`,
      "massage therapist Aerocity",
    ],
  });
  // Share previews use the therapist's own photo.
  const image = { url: `${SITE_URL}${t.photo}`, width: 600, height: 800, alt: `${t.name}, ${t.role}` };
  return {
    ...base,
    openGraph: { ...base.openGraph, type: "profile", images: [image] },
    twitter: { ...base.twitter, card: "summary", images: [image.url] },
  };
}

export default async function TherapistPage({ params }: PageProps<"/therapists/[slug]">) {
  const { slug } = await params;
  const t = getTherapist(slug);
  if (!t) notFound();

  const [e1] = t.expertise;
  const rate = formatRate(t.ratePerHour);
  const others = otherTherapists(t.slug);
  const bookUrl = waLink(`Hi The Russian Spa Center, I would like to book ${t.name} for a ${e1} session.`);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(...therapistLd(t)) }} />

      {/* Hero: H1 with the search phrase, then rate and key facts — all visible on the first screen. */}
      <section className={`hero page-hero ${s.hero}`}>
        <div className="container">
          <Breadcrumb items={[{ name: "Therapists", path: THERAPISTS_PATH }, { name: t.name }]} />
          <h1>
            {t.name} – <span className="hl">{e1}</span> in Aerocity
          </h1>
          <ul className={s.heroFacts}>
            <li>
              <strong>{rate}</strong>/hour
            </li>
            <li>
              Age <strong>{t.age}</strong>
            </li>
            <li>
              <strong>{t.experienceYears}+</strong> yrs experience
            </li>
            <li>Open 24 hours</li>
          </ul>
          <p className={s.heroLead}>{t.shortDescription}</p>
        </div>
      </section>

      <section className={`section ${s.profileSection}`}>
        <div className={`container ${s.profile}`}>
          <figure className={s.photo}>
            <TherapistPhoto name={t.name} image={t.photo} alt={`${t.name}, ${t.role} at The Russian Spa Center, New Delhi`} priority />
          </figure>

          <div>
            <div className={s.rate}>
              <p>
                <strong>{rate}</strong>
                <span>per 60-minute {e1}</span>
              </p>
              <a className="btn btn--white" href={bookUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={18} aria-hidden="true" /> Book now
              </a>
            </div>

            <dl className={s.facts}>
              <div>
                <dt>Age</dt>
                <dd>{t.age} years</dd>
              </div>
              <div>
                <dt>Experience</dt>
                <dd>{t.experienceYears}+ years</dd>
              </div>
              <div>
                <dt>Speciality</dt>
                <dd>{e1}</dd>
              </div>
              <div>
                <dt>Languages</dt>
                <dd>{t.languages.join(", ")}</dd>
              </div>
            </dl>

            <div className={s.block}>
              <h2>
                {t.name}&apos;s massage rates
              </h2>
              <table className={s.prices}>
                <thead>
                  <tr>
                    <th scope="col">Session</th>
                    <th scope="col">Price</th>
                  </tr>
                </thead>
                <tbody>
                  {t.sessions.map((x) => (
                    <tr key={x.minutes}>
                      <td>
                        {e1} · {formatMinutes(x.minutes)}
                      </td>
                      <td>{formatRate(x.price)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className={s.note}>Price confirmed before your session · no night surcharge · cash, card & UPI</p>
            </div>

            <div className={s.block}>
              <h2>Expertise</h2>
              <ul className={s.chips}>
                {t.expertise.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>

            <div className={s.block}>
              <h2>About {t.name}</h2>
              {t.description.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className={s.actions}>
              <a className="btn btn--primary btn--lg" href={bookUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={18} aria-hidden="true" /> Book {t.name} on WhatsApp
              </a>
              <a className="btn btn--outline btn--lg" href={`tel:${PHONE_E164}`}>
                <Phone size={18} aria-hidden="true" /> Call to book
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Where: address + links to every location page (local SEO, internal links). */}
      <section className="section section--soft" aria-labelledby="where-title">
        <div className={`container ${s.where}`}>
          <div>
            <h2 id="where-title">Where {t.name} works</h2>
            <ul className={s.whereList}>
              <li>
                <MapPin size={18} aria-hidden="true" /> The Russian Spa Center, {ADDRESS_ONE_LINE}
              </li>
              <li>
                <Clock size={18} aria-hidden="true" /> {HOURS_LABEL}
              </li>
              <li>
                <Navigation size={18} aria-hidden="true" />
                <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">
                  Get directions on Google Maps
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className={s.areasTitle}>Book {t.name} for {e1} near you</h3>
            <ul className={s.areas}>
              {AREA_INDEX.map((a) => (
                <li key={a.path}>
                  <Link href={a.path}>
                    {a.label}
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className={`container ${s.faqWrap}`}>
          <h2 id="faq-title">Questions about booking {t.name}</h2>
          <Faq items={t.faqs} />
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="more-title">
        <div className="container">
          <div className={s.moreHead}>
            <h2 id="more-title">More massage therapists in Aerocity</h2>
            <Link href={THERAPISTS_PATH} className="btn btn--link">
              View all {THERAPISTS.length} therapists <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <ul className={s.grid}>
            {others.map((o) => (
              <li key={o.slug}>
                <TherapistCard t={o} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand message={`Hi The Russian Spa Center, I'd like to book ${t.name} today.`} />
    </>
  );
}
