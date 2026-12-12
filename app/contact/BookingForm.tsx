"use client";

import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { EMAIL, waLink } from "../lib/site";
import { SERVICES } from "../lib/services";
import s from "./Contact.module.css";

const TREATMENTS = Object.values(SERVICES).map((svc) => svc.name);
const WHERE = ["At the spa in Aerocity", "Hotel room visit", "Home visit"];

/**
 * The site is a static export with no server, so the form does not POST
 * anywhere. It composes the booking as a WhatsApp message (or an email) and
 * hands it to the guest's own app — nothing is stored by the website.
 */
export default function BookingForm() {
  const [error, setError] = useState("");

  function compose(form: HTMLFormElement) {
    const d = new FormData(form);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    if (!get("name") || !get("phone")) {
      setError("Please add your name and phone number so we can confirm your booking.");
      return null;
    }
    if (!/^[+\d][\d\s-]{7,}$/.test(get("phone"))) {
      setError("Please enter a valid phone number.");
      return null;
    }
    setError("");
    return [
      "Hi The Russian Spa Center, I'd like to book a session.",
      `Name: ${get("name")}`,
      `Phone: ${get("phone")}`,
      `Treatment: ${get("treatment")}`,
      `Duration: ${get("duration")}`,
      `Where: ${get("where")}${get("location") ? ` (${get("location")})` : ""}`,
      get("when") ? `Preferred time: ${get("when").replace("T", " ")}` : "",
      get("message") ? `Notes: ${get("message")}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const text = compose(e.currentTarget);
    if (text) window.open(waLink(text), "_blank", "noopener,noreferrer");
  }

  function onEmail(e: React.MouseEvent<HTMLButtonElement>) {
    const form = e.currentTarget.form;
    if (!form) return;
    const text = compose(form);
    if (text) {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Spa booking request")}&body=${encodeURIComponent(text)}`;
    }
  }

  return (
    <form className={s.form} onSubmit={onSubmit} noValidate>
      <div className={s.row2}>
        <label>
          <span>Your name *</span>
          <input name="name" type="text" autoComplete="name" required placeholder="Full name" />
        </label>
        <label>
          <span>Phone / WhatsApp *</span>
          <input name="phone" type="tel" autoComplete="tel" inputMode="tel" required placeholder="+91 98xxx xxxxx" />
        </label>
      </div>
      <div className={s.row2}>
        <label>
          <span>Treatment</span>
          <select name="treatment" defaultValue="Full Body Massage">
            {TREATMENTS.map((t) => (
              <option key={t}>{t}</option>
            ))}
            <option>Not sure — please suggest</option>
          </select>
        </label>
        <label>
          <span>Duration</span>
          <select name="duration" defaultValue="60 min">
            <option>45 min</option>
            <option>60 min</option>
            <option>90 min</option>
            <option>120 min</option>
          </select>
        </label>
      </div>
      <div className={s.row2}>
        <label>
          <span>Where</span>
          <select name="where" defaultValue={WHERE[0]}>
            {WHERE.map((w) => (
              <option key={w}>{w}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Preferred date &amp; time</span>
          <input name="when" type="datetime-local" />
        </label>
      </div>
      <label>
        <span>Hotel name or area (for visits)</span>
        <input name="location" type="text" placeholder="e.g. JW Marriott Aerocity / Dwarka Sector 12" />
      </label>
      <label>
        <span>Anything we should know?</span>
        <textarea name="message" rows={4} placeholder="Preferred pressure, injuries, couple booking…" />
      </label>

      {error ? (
        <p className={s.error} role="alert">
          {error}
        </p>
      ) : null}

      <div className={s.actions}>
        <button type="submit" className="btn btn--whatsapp btn--lg">
          <Send size={17} aria-hidden="true" /> Send on WhatsApp
        </button>
        <button type="button" className="btn btn--ghost btn--lg" onClick={onEmail}>
          <Mail size={17} aria-hidden="true" /> Send by email
        </button>
      </div>
      <p className={s.small}>
        Your details go straight to our booking team through your own WhatsApp or email app; this website does not
        store them. Adults 18+ only.
      </p>
    </form>
  );
}
