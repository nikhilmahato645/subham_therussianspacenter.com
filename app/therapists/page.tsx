import Breadcrumb from "../components/Breadcrumb";
import CtaBand from "../components/CtaBand";
import TherapistCard from "../components/TherapistCard";
import { jsonLd, pageMetadata } from "../lib/site";
import { THERAPISTS, THERAPISTS_PATH, formatRate, therapistIndexLd } from "../lib/therapists";
import s from "../components/Therapist.module.css";

const rates = THERAPISTS.map((t) => t.ratePerHour);
const FROM = formatRate(Math.min(...rates));

const TITLE = `Our Massage Therapists in Aerocity – Russian, Thai & Swedish | From ${FROM}/hr`;
const DESCRIPTION = `Meet the ${THERAPISTS.length} certified massage therapists at The Russian Spa Center, New Delhi — Russian, Swedish, Thai, deep tissue and aromatherapy experts. Sessions from ${FROM} per hour.`;

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: THERAPISTS_PATH });

export default function TherapistsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(...therapistIndexLd(TITLE, DESCRIPTION)) }} />

      <section className="hero page-hero">
        <div className="container">
          <Breadcrumb items={[{ name: "Therapists" }]} />
          <h1>
            Our <span className="hl">massage therapists</span> in Aerocity
          </h1>
          <p className="hero__lead">
            {THERAPISTS.length} certified therapists for Russian, Swedish, Thai, deep tissue and aromatherapy massage.
            Pick a therapist to see their expertise, languages and hourly rate — sessions from {FROM}.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <ul className={s.grid}>
            {THERAPISTS.map((t) => (
              <li key={t.slug}>
                <TherapistCard t={t} as="h2" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
