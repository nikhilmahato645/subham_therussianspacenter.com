import Link from "next/link";
import { ArrowRight } from "lucide-react";
import TherapistCard from "../components/TherapistCard";
import { THERAPISTS, THERAPISTS_PATH } from "../lib/therapists";
import s from "./Home.module.css";

/** How many therapists the home page shows; the rest are on /therapists/. */
const HOME_COUNT = 10;

/** Simple vertical list: one therapist card below the other. */
export default function Therapists() {
  return (
    <section className={s.therapists} aria-labelledby="therapists-title">
      <div className="container">
        <div className={s.thHead}>
          <p className="eyebrow">Our team</p>
          <h2 id="therapists-title">
            Meet our <span className="hl">therapists</span>
          </h2>
        </div>
        <ul className={s.thList}>
          {THERAPISTS.slice(0, HOME_COUNT).map((t) => (
            <li key={t.slug}>
              <TherapistCard t={t} />
            </li>
          ))}
        </ul>
        <p className={s.thAll}>
          <Link href={THERAPISTS_PATH} className="btn btn--primary btn--lg">
            View all {THERAPISTS.length} therapists <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </p>
      </div>
    </section>
  );
}
