import { Check, MessageCircle, Phone } from "lucide-react";
import { FIRST_VISIT_OFFER, PRICE_INCLUDES, PRICE_LIST, formatINR } from "../lib/services";
import { PHONE_E164, waLink } from "../lib/site";

/** Razorpay-style pricing block: plan cards on the left, inclusions on the right. */
export default function PriceList({ area }: { area?: string }) {
  return (
    <div className="pricing">
      <div className="pricing__offer">
        <span className="badge badge--light">{FIRST_VISIT_OFFER.label}</span>
        <p className="pricing__from">
          From <strong>{formatINR(FIRST_VISIT_OFFER.price)}</strong>
        </p>
        <p className="pricing__note">{FIRST_VISIT_OFFER.note}</p>
        <h3 className="pricing__inc-title">Every session includes</h3>
        <ul className="pricing__inc">
          {PRICE_INCLUDES.map((i) => (
            <li key={i}>
              <Check size={16} aria-hidden="true" /> {i}
            </li>
          ))}
        </ul>
        <div className="pricing__cta">
          <a
            href={waLink(`Hi, I'd like to claim the first-visit offer${area ? ` (${area})` : ""}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--white"
          >
            <MessageCircle size={16} aria-hidden="true" /> Claim on WhatsApp
          </a>
          <a href={`tel:${PHONE_E164}`} className="btn btn--outline-light">
            <Phone size={16} aria-hidden="true" /> Call to book
          </a>
        </div>
      </div>

      <div className="pricing__table" role="table" aria-label="Spa price list">
        <div className="pricing__row pricing__row--head" role="row">
          <span role="columnheader">Treatment</span>
          <span role="columnheader">Duration</span>
          <span role="columnheader">Price</span>
        </div>
        {PRICE_LIST.map((p) => (
          <div key={p.name} className="pricing__row" role="row">
            <span role="cell">
              <strong>{p.name}</strong>
              <small>{p.note}</small>
            </span>
            <span role="cell">{p.duration}</span>
            <span role="cell" className="pricing__price">
              {formatINR(p.price)}
            </span>
          </div>
        ))}
        <p className="pricing__foot">
          Prices are per guest and inclusive of a private room. Longer sessions, couple bookings, hotel and home visits
          are quoted on request — ask on WhatsApp for the current rate card.
        </p>
      </div>
    </div>
  );
}
