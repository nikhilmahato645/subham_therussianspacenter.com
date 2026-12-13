import { ArrowRight } from "lucide-react";
import { waLink } from "../lib/site";
import { HOTELS } from "./hotels";
import s from "./Home.module.css";

/** "Our hotel outlets" — shared by the home page and every location page. */
export default function HotelOutlets() {
  return (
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
  );
}
