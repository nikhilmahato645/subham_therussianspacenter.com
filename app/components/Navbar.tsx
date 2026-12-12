"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BadgePercent,
  ChevronDown,
  ChevronRight,
  House,
  Info,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  Phone,
  Sparkles,
  Tag,
  X,
} from "lucide-react";
import Logo from "./Logo";
import { AREA_INDEX } from "../lib/location";
import { FIRST_VISIT_OFFER, formatINR } from "../lib/services";
import { DIRECTIONS_URL, PHONE_DISPLAY, PHONE_E164, WHATSAPP_URL, waLink } from "../lib/site";

const NAV = [
  { href: "/", label: "Home", icon: House },
  { href: "/spa-in-aerocity/", label: "Spa in Aerocity", icon: MapPin },
  { href: "/#services", label: "Services", icon: Sparkles },
  { href: "/#pricing", label: "Pricing", icon: Tag },
  { href: "/about/", label: "About", icon: Info },
  { href: "/contact/", label: "Contact", icon: Mail },
];

const OFFER_MSG = `Hi The Russian Spa Center, I'd like to book with the first-visit offer (from ${formatINR(FIRST_VISIT_OFFER.price)}).`;

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  // Close the drawer on navigation and lock page scroll while it is open.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Escape closes the drawer; focus moves into it on open and back to the burger on close.
  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      closeRef.current?.focus();
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }
    if (wasOpen.current) {
      wasOpen.current = false;
      burgerRef.current?.focus();
    }
  }, [open]);

  // A hairline shadow appears once the page moves under the sticky header.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href);
  const inLocations = AREA_INDEX.some((a) => a.path === pathname);

  return (
    <>
      {/* Razorpay-style announcement strip */}
      <div className="annc">
        <div className="container annc__inner">
          <p className="annc__title">First-visit offer</p>
          <span className="annc__chip">
            <i>
              <BadgePercent size={15} aria-hidden="true" />
            </i>
            From {formatINR(FIRST_VISIT_OFFER.price)}
          </span>
          <p className="annc__text">Full body, Russian &amp; Swedish massage — open 24×7.</p>
          <a href={waLink(OFFER_MSG)} target="_blank" rel="noopener noreferrer" className="btn btn--dark">
            Book now
          </a>
          <div className="annc__icons">
            <a href={`tel:${PHONE_E164}`} aria-label={`Call ${PHONE_DISPLAY}`}>
              <Phone size={16} aria-hidden="true" />
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp us">
              <MessageCircle size={16} aria-hidden="true" />
            </a>
            <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" aria-label="Get directions">
              <MapPin size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <header className={`header${scrolled ? " is-scrolled" : ""}`}>
        <div className="container header__inner">
          <Logo />

          <nav className="nav" aria-label="Main">
            <ul className="nav__list">
              <li>
                <Link href="/spa-in-aerocity/" className="nav__link" aria-current={isActive("/spa-in-aerocity/") ? "page" : undefined}>
                  <MapPin size={16} aria-hidden="true" className="nav__icon" />
                  Spa in Aerocity
                </Link>
              </li>
              <li className="nav__drop">
                <button type="button" className={`nav__link${inLocations ? " is-active" : ""}`} aria-haspopup="true">
                  <Navigation size={15} aria-hidden="true" className="nav__icon" />
                  Locations <ChevronDown size={15} aria-hidden="true" />
                </button>
                <div className="nav__menu">
                  {AREA_INDEX.map((a) => (
                    <Link key={a.path} href={a.path} className="nav__menu-item">
                      <strong>{a.label}</strong>
                      <span>{a.meta}</span>
                    </Link>
                  ))}
                </div>
              </li>
              {NAV.slice(2).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="nav__link" aria-current={isActive(item.href) ? "page" : undefined}>
                    <item.icon size={16} aria-hidden="true" className="nav__icon" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header__cta">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--sm">
              Book Now
            </a>
            <button
              ref={burgerRef}
              type="button"
              className="header__burger"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu: a panel that slides in from the left over a dimmed page. */}
      <div className={`drawer-backdrop${open ? " is-open" : ""}`} aria-hidden="true" onClick={() => setOpen(false)} />
      <aside
        id="mobile-menu"
        className={`drawer${open ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
      >
        <a href={waLink(OFFER_MSG)} target="_blank" rel="noopener noreferrer" className="drawer__offer">
          <i>
            <BadgePercent size={18} aria-hidden="true" />
          </i>
          <span>
            <strong>First-visit offer</strong>
            <small>Full body massage from {formatINR(FIRST_VISIT_OFFER.price)}, open 24×7</small>
          </span>
          <ChevronRight size={18} aria-hidden="true" />
        </a>

        <div className="drawer__head">
          <Logo />
          <a href={`tel:${PHONE_E164}`} className="drawer__call">
            Call us
          </a>
          <button ref={closeRef} type="button" className="drawer__close" aria-label="Close menu" onClick={() => setOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <nav className="drawer__body" aria-label="Mobile">
          <p className="drawer__label">Menu</p>
          {NAV.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="drawer__link"
              aria-current={isActive(href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              <i className="drawer__icon">
                <Icon size={15} aria-hidden="true" />
              </i>
              <span className="drawer__text">{label}</span>
              <ChevronRight size={16} aria-hidden="true" className="drawer__chev" />
            </Link>
          ))}

          <hr className="drawer__sep" />

          <p className="drawer__label">Locations</p>
          {AREA_INDEX.map((a) => (
            <Link
              key={a.path}
              href={a.path}
              className="drawer__link"
              aria-current={isActive(a.path) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              <i className="drawer__icon">
                <MapPin size={15} aria-hidden="true" />
              </i>
              <span className="drawer__text">
                {a.label}
                <small>{a.meta}</small>
              </span>
              <ChevronRight size={16} aria-hidden="true" className="drawer__chev" />
            </Link>
          ))}

          <hr className="drawer__sep" />

          <p className="drawer__label">Talk to us</p>
          <a href={`tel:${PHONE_E164}`} className="drawer__link">
            <i className="drawer__icon">
              <Phone size={15} aria-hidden="true" />
            </i>
            <span className="drawer__text">{PHONE_DISPLAY}</span>
            <ChevronRight size={16} aria-hidden="true" className="drawer__chev" />
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="drawer__link">
            <i className="drawer__icon">
              <MessageCircle size={15} aria-hidden="true" />
            </i>
            <span className="drawer__text">WhatsApp us</span>
            <ChevronRight size={16} aria-hidden="true" className="drawer__chev" />
          </a>
          <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="drawer__link">
            <i className="drawer__icon">
              <MapPin size={15} aria-hidden="true" />
            </i>
            <span className="drawer__text">Get directions</span>
            <ChevronRight size={16} aria-hidden="true" className="drawer__chev" />
          </a>
        </nav>

        <div className="drawer__foot">
          <a href={waLink(OFFER_MSG)} target="_blank" rel="noopener noreferrer" className="btn btn--primary drawer__book">
            Book Now <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </aside>
    </>
  );
}
