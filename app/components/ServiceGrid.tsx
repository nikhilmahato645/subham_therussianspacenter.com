import { ArrowRight, Clock, Gauge } from "lucide-react";
import Img from "./Img";
import { SERVICES, type ServiceId } from "../lib/services";
import { waLink } from "../lib/site";

type Item = { id: ServiceId; note?: string };

/** Treatment cards. `note` replaces the generic description with an area-specific one. */
export default function ServiceGrid({ items, area }: { items: Item[]; area?: string }) {
  return (
    <div className="svc-grid">
      {items.map(({ id, note }) => {
        const s = SERVICES[id];
        return (
          <article key={id} className="svc">
            <div className="svc__img">
              <Img name={s.image} alt={s.imageAlt} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
            </div>
            <div className="svc__body">
              <h3>{s.name}</h3>
              <p>{note ?? s.desc}</p>
              <ul className="svc__meta">
                <li>
                  <Clock size={14} aria-hidden="true" /> {s.duration}
                </li>
                <li>
                  <Gauge size={14} aria-hidden="true" /> {s.pressure}
                </li>
              </ul>
              <a
                className="svc__link"
                href={waLink(`Hi, I'd like to book a ${s.name}${area ? ` (${area})` : ""}. Please share available slots.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book {s.name.toLowerCase()} <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </article>
        );
      })}
    </div>
  );
}
