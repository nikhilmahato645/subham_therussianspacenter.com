import { ArrowRight, Phone } from "lucide-react";
import { PHONE_DISPLAY, PHONE_E164, waLink } from "../lib/site";

type Props = { title?: React.ReactNode; text?: string; message?: string };

/** Razorpay-style closing strip: big headline, one blue button, one outline button. */
export default function CtaBand({
  title = (
    <>
      Ready to unwind? <span className="hl">We&apos;re open right now.</span>
    </>
  ),
  text = "Same-day and late-night appointments · Private rooms · 10 minutes from IGI Airport",
  message = "Hi The Russian Spa Center, I'd like to book a session today.",
}: Props) {
  return (
    <section className="cta-band" aria-label="Book a session">
      <div className="container cta-band__inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-band__actions">
          <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--lg">
            Book Now <ArrowRight size={18} aria-hidden="true" className="btn__arrow" />
          </a>
          <a href={`tel:${PHONE_E164}`} className="btn btn--outline btn--lg">
            <Phone size={18} aria-hidden="true" /> {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}
