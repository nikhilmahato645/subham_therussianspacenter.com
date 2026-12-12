import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatRate, type Therapist } from "../lib/therapists";
import TherapistPhoto from "./TherapistPhoto";
import s from "./Therapist.module.css";

type Props = { t: Therapist; as?: "h2" | "h3" };

/** Photo card with name, age, hourly rate and a link to the therapist's profile page. */
export default function TherapistCard({ t, as: H = "h3" }: Props) {
  return (
    <article className={s.card}>
      <TherapistPhoto name={t.name} image={t.photo} />
      <div className={s.overlay}>
        <div>
          <H className={s.cardName}>{t.name}</H>
          <p className={s.cardMeta}>
            Age {t.age} · {formatRate(t.ratePerHour)}/hr
          </p>
          <p className={s.cardRole}>{t.role}</p>
        </div>
        <Link href={t.path} className={s.cardBtn} aria-label={`View details of ${t.name}, ${t.role}`}>
          View details <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
