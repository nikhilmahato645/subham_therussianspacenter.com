import { MessageCircle, Phone } from "lucide-react";
import { PHONE_E164, WHATSAPP_URL } from "../lib/site";

/** Desktop: floating WhatsApp button. Mobile: a fixed Call | WhatsApp bar. */
export default function FloatingActions() {
  return (
    <>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fab-wa"
        aria-label="Chat with The Russian Spa Center on WhatsApp"
      >
        <MessageCircle size={26} aria-hidden="true" />
      </a>
      <div className="mbar">
        <a href={`tel:${PHONE_E164}`} className="mbar__call">
          <Phone size={18} aria-hidden="true" /> Call now
        </a>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mbar__wa">
          <MessageCircle size={18} aria-hidden="true" /> WhatsApp
        </a>
      </div>
    </>
  );
}
