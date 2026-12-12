import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionHead from "../components/SectionHead";
import MapCard from "../components/MapCard";
import Faq from "../components/Faq";
import BookingForm from "./BookingForm";
import {
  ADDRESS_ONE_LINE,
  BUSINESS_ID,
  DIRECTIONS_URL,
  EMAIL,
  HOURS_LABEL,
  PHONE_2_DISPLAY,
  PHONE_2_E164,
  PHONE_DISPLAY,
  PHONE_E164,
  WHATSAPP_URL,
  breadcrumbLd,
  faqLd,
  jsonLd,
  pageMetadata,
  webPageLd,
  type Faq as FaqItem,
} from "../lib/site";
import s from "./Contact.module.css";

const TITLE = "Contact The Russian Spa Center | Book a Massage 24x7 · +91 95995 47138";
const DESCRIPTION =
  "Book a massage at The Russian Spa Center, New Delhi: call +91 95995 47138, WhatsApp or email. Block-Asset No. 6, Aerocity, near IGI Airport. Open 24 hours, 7 days.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/contact/" });

const FAQS: FaqItem[] = [
  {
    q: "What is the fastest way to book?",
    a: "WhatsApp is fastest — send your preferred treatment and time and we usually confirm within minutes, day or night. You can also call +91 95995 47138 or +91 95995 47192.",
  },
  {
    q: "Can I walk in without an appointment?",
    a: "Yes, walk-ins are welcome 24 hours a day. A quick message beforehand guarantees a room, especially between 8 PM and 1 AM and on weekends.",
  },
  {
    q: "How do I book a hotel or home visit?",
    a: "Choose \"Hotel room visit\" or \"Home visit\" in the form above, or send your hotel name or area on WhatsApp. We will confirm therapist availability, timing and the rate before you commit.",
  },
  {
    q: "Can I change or cancel my booking?",
    a: "Yes. Message or call us as early as possible — ideally at least two hours before your appointment — so we can offer the slot to another guest.",
  },
];

const CHANNELS = [
  { icon: Phone, label: "Call us", value: PHONE_DISPLAY, href: `tel:${PHONE_E164}`, note: `or ${PHONE_2_DISPLAY}` },
  { icon: MessageCircle, label: "WhatsApp", value: "Chat to book", href: WHATSAPP_URL, note: "Fastest — replies in minutes", external: true },
  { icon: Mail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, note: "For corporate & group bookings" },
  { icon: MapPin, label: "Visit", value: "Asset No. 6, Aerocity", href: DIRECTIONS_URL, note: "Get directions", external: true },
];

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            { ...webPageLd({ type: "ContactPage", path: "/contact/", name: TITLE, description: DESCRIPTION }), mainEntity: { "@id": BUSINESS_ID } },
            breadcrumbLd([{ name: "Contact", path: "/contact/" }]),
            faqLd(FAQS)
          ),
        }}
      />

      <PageHero
        crumb="Contact"
        eyebrow={HOURS_LABEL}
        title={
          <>
            Contact <span className="hl">The Russian Spa Center</span> — book a massage any time
          </>
        }
        lead="We are here to help you relax and rejuvenate. Reach out for appointments, questions or special requests — our team answers 24 hours a day."
      />

      <section className={s.channelsWrap} aria-label="Ways to reach us">
        <div className={`container ${s.channels}`}>
          {CHANNELS.map((c) => (
            <a
              key={c.label}
              href={c.href}
              className={s.channel}
              {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <span className="feature__icon">
                <c.icon size={20} aria-hidden="true" />
              </span>
              <span className={s.chLabel}>{c.label}</span>
              <strong>{c.value}</strong>
              <span className={s.chNote}>{c.note}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="section">
        <div className={`container ${s.grid}`}>
          <div>
            <SectionHead
              align="left"
              eyebrow="Booking request"
              title="Tell us what you would like"
              intro="Fill in the form and send it on WhatsApp or by email. We will confirm your slot, therapist and price."
            />
            <BookingForm />
          </div>
          <aside className={s.side}>
            <h2>The Russian Spa Center</h2>
            <ul>
              <li>
                <MapPin size={18} aria-hidden="true" /> <span>{ADDRESS_ONE_LINE}</span>
              </li>
              <li>
                <Phone size={18} aria-hidden="true" />
                <span>
                  <a href={`tel:${PHONE_E164}`}>{PHONE_DISPLAY}</a>
                  <br />
                  <a href={`tel:${PHONE_2_E164}`}>{PHONE_2_DISPLAY}</a>
                </span>
              </li>
              <li>
                <Mail size={18} aria-hidden="true" /> <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
              <li>
                <Clock size={18} aria-hidden="true" /> <span>Monday – Sunday: open 24 hours, including public holidays</span>
              </li>
            </ul>
            <div className={s.sideNote}>
              <strong>Coming from the airport?</strong>
              <p>
                We are about 10 minutes from Terminal 3 and a five-minute walk from Aerocity metro on the Airport Express
                Line.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section--soft" aria-label="Map">
        <div className="container">
          <MapCard title="Find us in Aerocity" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Booking FAQs" title="Before you book" />
          <Faq items={FAQS} />
        </div>
      </section>
    </>
  );
}
