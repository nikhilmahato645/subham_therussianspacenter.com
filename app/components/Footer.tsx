import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Clock, Lock, Mail, MapPin, Moon, Phone } from "lucide-react";
import Logo from "./Logo";
import Social from "./Social";
import { AREA_INDEX } from "../lib/location";
import {
  ADDRESS_ONE_LINE,
  DIRECTIONS_URL,
  EMAIL,
  HOURS_LABEL,
  PHONE_2_DISPLAY,
  PHONE_2_E164,
  PHONE_DISPLAY,
  PHONE_E164,
} from "../lib/site";

/** Every indexable page is linked from the footer, so each is one click from any other. */
const COMPANY = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About us" },
  { href: "/therapists/", label: "Our therapists" },
  { href: "/contact/", label: "Contact & booking" },
  { href: "/#pricing", label: "Price list" },
  { href: "/#faq", label: "FAQs" },
  { href: "/privacy-policy/", label: "Privacy policy" },
  { href: "/terms-and-conditions/", label: "Terms & conditions" },
];

/** Treatment links point at the matching panel of the home page's treatment tabs. */
const TREATMENTS = [
  { href: "/#body-massage", label: "Full Body Massage" },
  { href: "/#russian-spa", label: "Russian Massage" },
  { href: "/#body-massage", label: "Swedish Massage" },
  { href: "/#body-massage", label: "Deep Tissue Massage" },
  { href: "/#russian-spa", label: "Thai Massage" },
  { href: "/#couple-spa", label: "Couple Massage" },
  { href: "/#hotel-home-spa", label: "Hotel & Home Spa" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Logo tone="light" />
            <p>
              The Russian Spa Center is a day spa in Aerocity, New Delhi for full body massage, Russian massage, couple spa
              and hotel &amp; home spa — with private rooms, certified therapists and doors that stay open all night,
              ten minutes from IGI Airport.
            </p>
            <Social />
            <div className="footer__badges">
              <span>
                <Moon size={14} aria-hidden="true" /> Open 24×7
              </span>
              <span>
                <Lock size={14} aria-hidden="true" /> Private rooms
              </span>
              <span>
                <BadgeCheck size={14} aria-hidden="true" /> Certified therapists
              </span>
            </div>
          </div>

          <div className="footer__col">
            <h2 className="footer__title">Treatments</h2>
            {TREATMENTS.map((t) => (
              <Link key={t.label} href={t.href}>
                {t.label}
              </Link>
            ))}
          </div>

          <div className="footer__col">
            <h2 className="footer__title">Locations</h2>
            {AREA_INDEX.map((a) => (
              <Link key={a.path} href={a.path}>
                {a.label}
              </Link>
            ))}
          </div>

          <div className="footer__col">
            <h2 className="footer__title">Company</h2>
            {COMPANY.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </div>

          <div className="footer__col footer__contact">
            <h2 className="footer__title">Visit us</h2>
            <address>
              <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">
                <MapPin size={16} aria-hidden="true" />
                <span>{ADDRESS_ONE_LINE}</span>
              </a>
              <a href={`tel:${PHONE_E164}`}>
                <Phone size={16} aria-hidden="true" /> {PHONE_DISPLAY}
              </a>
              <a href={`tel:${PHONE_2_E164}`}>
                <Phone size={16} aria-hidden="true" /> {PHONE_2_DISPLAY}
              </a>
              <a href={`mailto:${EMAIL}`}>
                <Mail size={16} aria-hidden="true" /> {EMAIL}
              </a>
              <span>
                <Clock size={16} aria-hidden="true" /> {HOURS_LABEL}
              </span>
            </address>
            <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="footer__dir">
              Get directions <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {year} The Russian Spa Center. All rights reserved. Adults 18+ only. Professional spa and wellness services only.</p>
          <div>
            <Link href="/privacy-policy/">Privacy</Link>
            <Link href="/terms-and-conditions/">Terms</Link>
            <a href="/sitemap.xml">Sitemap</a>
          </div>
        </div>
      </div>

      {/* Giant wordmark. Decorative: the business name is already in the logo and copyright line. */}
      <div className="footer__word" aria-hidden="true">
        <svg viewBox="0 0 1200 122" role="presentation">
          <defs>
            <linearGradient id="footer-word-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#305eff" />
              <stop offset="0.55" stopColor="#6d8dff" />
              <stop offset="1" stopColor="#305eff" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <text x="0" y="106" fontSize="124" textLength="1200" lengthAdjust="spacing" fill="url(#footer-word-fill)">
            therussianspacenter
          </text>
        </svg>
      </div>
    </footer>
  );
}
