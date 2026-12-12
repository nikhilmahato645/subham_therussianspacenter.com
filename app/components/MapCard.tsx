import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import {
  ADDRESS_ONE_LINE,
  BUSINESS_NAME,
  DIRECTIONS_URL,
  EMAIL,
  HOURS_LABEL,
  MAP_EMBED_URL,
  PHONE_2_DISPLAY,
  PHONE_2_E164,
  PHONE_DISPLAY,
  PHONE_E164,
} from "../lib/site";

/** Name, address and phone block + lazy-loaded map. Same NAP on every page. */
export default function MapCard({ title = "Visit The Russian Spa Center" }: { title?: string }) {
  return (
    <div className="mapcard">
      <div className="mapcard__info">
        <h3>{title}</h3>
        <p className="mapcard__name">{BUSINESS_NAME}</p>
        <ul>
          <li>
            <MapPin size={18} aria-hidden="true" /> <span>{ADDRESS_ONE_LINE}</span>
          </li>
          <li>
            <Phone size={18} aria-hidden="true" />
            <span>
              <a href={`tel:${PHONE_E164}`}>{PHONE_DISPLAY}</a> · <a href={`tel:${PHONE_2_E164}`}>{PHONE_2_DISPLAY}</a>
            </span>
          </li>
          <li>
            <Mail size={18} aria-hidden="true" /> <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </li>
          <li>
            <Clock size={18} aria-hidden="true" /> <span>{HOURS_LABEL}</span>
          </li>
        </ul>
        <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
          <Navigation size={16} aria-hidden="true" /> Get directions
        </a>
      </div>
      <div className="mapcard__map">
        <iframe
          src={MAP_EMBED_URL}
          title="Map: The Russian Spa Center, Asset No. 6, Aerocity, New Delhi"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}
