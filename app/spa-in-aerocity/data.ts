import type { LocationContent } from "../lib/location";
import { PRICE_SUMMARY } from "../lib/services";
import { ADDRESS_ONE_LINE, ADDRESS_SHORT } from "../lib/site";

/**
 * Aerocity is the premises itself. Angle: the hospitality district —
 * travellers, hotel guests, late arrivals, Worldmark offices. This URL ranked
 * on the old site, so it keeps its exact path.
 *
 * Primary keyword: "spa in aerocity". "Russian spa in aerocity" belongs to the
 * home page — this page links there instead of competing for it.
 *
 * TODO(confirm) before publishing — travel times and the hotels named below
 * are not in app/lib/site.ts:
 * - ~10 min to IGI Terminal 3, ~5 min walk from Aerocity metro
 * - every row of `nearby` (hotel names and minutes)
 * - that Lemon Tree Premier and Red Fox share the Asset No. 6 address
 */
export const AEROCITY: LocationContent = {
  path: "/spa-in-aerocity/",
  areaName: "Aerocity",
  breadcrumb: "Spa in Aerocity",

  seo: {
    title: "Spa in Aerocity | 24x7 Body Massage Near Delhi Airport",
    description:
      "Spa in Aerocity, open 24x7: body massage in Aerocity, Russian and couple massage in private rooms near IGI Airport hotels. Book a slot on WhatsApp.",
    ogTitle: "Spa in Aerocity — Open 24 Hours, Minutes From Your Hotel",
    ogDescription:
      "Body massage, Russian massage and couple spa in Aerocity, New Delhi, with in-room hotel sessions. Open at every hour of the day and night.",
    keywords: [
      "spa in aerocity",
      "best spa in aerocity",
      "body massage in aerocity",
      "24 hour spa in aerocity",
      "spa near delhi airport",
      "hotel spa aerocity",
      "massage near igi airport",
    ],
  },

  hero: {
    eyebrow: `${ADDRESS_SHORT} · Open 24×7`,
    h1Lead: "Spa in",
    h1Highlight: "Aerocity",
    h1Tail: ", Open 24 Hours Near Delhi Airport",
    lead: [
      "Our spa in Aerocity sits inside the hospitality district, a short walk from the hotels and the Airport Express station. Choose a full body, Russian, Swedish, deep tissue, Thai or couple massage, in a closed private room, at any hour.",
    ],
    image: "luxury-spa-suite-aerocity",
    imageAlt: "Folded towel, a white orchid and smooth pebbles — body massage in Aerocity",
    facts: [
      { value: "24×7", label: "Open every day" },
      { value: "~10 min", label: "From IGI Terminal 3" }, // TODO(confirm)
      { value: "5 min", label: "Walk from Aerocity metro" }, // TODO(confirm)
      { value: "Private", label: "Single & couple rooms" },
    ],
  },

  quickAnswer: {
    q: "Is there a spa in Aerocity open all night?",
    a: `Yes. The Russian Spa Center at ${ADDRESS_SHORT} is open 24 hours, every day, a few minutes from the hotels and about 10 minutes from IGI Terminal 3. Book a full body, Russian, deep tissue, Thai or couple massage in a private room, or ask for an in-room session at your hotel.`,
  },

  intro: {
    eyebrow: "Spa in Aerocity, New Delhi",
    title: "A day spa built around a traveller's clock",
    paras: [
      "Aerocity is where Delhi meets the airport: hotels, the Worldmark office towers and the Airport Express station, all within a few minutes of each other. Most people here are tired in one of three ways — stiff from a long flight, wired after a late meeting, or simply too far from home to switch off.",
      "That is who we built the spa for. Every guest gets a closed private room, fresh linen opened in front of them, a shower and a therapist who asks about pressure and problem areas before starting. Rates are on our [published price list](/#pricing), the same at 3 AM as at 3 PM.",
      "Not everyone who visits is travelling. Plenty of regulars come from [Mahipalpur](/) next door, from [Vasant Kunj](/spa-in-vasant-kunj/) and from [Dwarka](/spa-in-dwarka/), because Aerocity is quick to reach and calm after dark.",
    ],
  },

  highlightsTitle: "Why Aerocity guests book with us",
  highlights: [
    {
      icon: "moon",
      title: "Open through the night",
      desc: "If your hotel spa has closed for the evening, we haven't. Every hour, every day, no night surcharge.",
    },
    {
      icon: "bed",
      title: "In-room hotel sessions",
      desc: "A therapist can come to your hotel room with a table, fresh linen and oils. Ask on WhatsApp.",
    },
    {
      icon: "timer",
      title: "Planned around your flight",
      desc: "Share your departure time and we plan the session backwards from it, shower included.",
    },
    {
      icon: "briefcase",
      title: "Quick between meetings",
      desc: "A 30–45 minute head, neck and shoulder session fits a gap in a Worldmark day.",
    },
  ],

  bodyMassage: {
    eyebrow: "Body massage in Aerocity",
    title: "Body massage in Aerocity for every kind of tired",
    paras: [
      "Most guests book a body massage in Aerocity for one of three reasons: recovery after a flight, relief after a week at a desk, or an hour of quiet. Each needs something different, so your therapist starts with a short consultation rather than a fixed routine.",
      "The full body massage covers back, shoulders, neck, arms, legs, feet and scalp with warm oil at the pressure you choose. Deep tissue goes further into knots; Thai keeps you clothed and uses stretches instead of oil. Sessions run 60, 90 or 120 minutes.",
    ],
    points: [
      { title: "After a long-haul flight", text: "Full body or Russian massage for the hips, lower back and calves." },
      { title: "After a week of meetings", text: "Deep tissue or head, neck & shoulder work for laptop posture." },
      { title: "Before an early departure", text: "Slow Swedish or aromatherapy, timed so you can sleep afterwards." },
      { title: "For two", text: "Couple massage in a private double room, side by side." },
    ],
  },

  treatmentsTitle: "Spa treatments in Aerocity",
  treatmentsIntro: "Every treatment is available at our spa in Aerocity, and most can be booked in your hotel room.",
  treatments: [
    {
      id: "full-body",
      note: "The most booked treatment from the Aerocity hotels — head to toe, warm oil, your pressure. The safe first choice.",
    },
    { id: "russian", note: "Brisk kneading and friction that wake up legs and backs after hours in an aircraft seat." },
    { id: "deep-tissue", note: "Slow, firm work on the neck, shoulders and lower back that business travel leaves behind." },
    { id: "swedish", note: "Long, gentle strokes that help a jet-lagged body settle before sleep." },
    { id: "couple", note: "Two therapists in one private double room — a favourite for a Delhi stopover." },
    {
      id: "hotel-home",
      note: "Stay put: a certified therapist comes to your Aerocity hotel room with a table, linen and oils.",
    },
  ],

  russianSpa: {
    eyebrow: "Russian massage in Aerocity",
    title: "Russian massage, a short walk from your hotel",
    paras: [
      "Russian massage is a structured technique of stroking, kneading, friction, percussion and vibration, developed in Russian sports and clinical practice. It is firmer and more energising than Swedish massage, and well suited to legs and backs that have been sitting for hours.",
      "Our Russian and Indian therapists each work in the technique they know best; mention a preference when you book. For the full story of Russian massage near the airport, read our guide to the [Russian spa in Mahipalpur](/).",
    ],
    image: "hero-russian-spa-aerocity",
    imageAlt: "Therapist kneading a guest's shoulders during a Russian massage in Aerocity",
  },

  nearby: {
    title: "How close is the spa to your Aerocity hotel?",
    intro: `Approximate times to ${ADDRESS_SHORT}. Allow extra time between 6 and 9 PM.`,
    // TODO(confirm): every row below.
    rows: [
      { place: "Lemon Tree Premier & Red Fox", time: "1–2 min", note: "Same Asset No. 6 address" },
      { place: "JW Marriott & Andaz", time: "3–5 min", note: "Short walk or drive" },
      { place: "Pullman & Novotel", time: "3–5 min", note: "Across the Aerocity plaza" },
      { place: "Holiday Inn · ibis · Aloft", time: "3–5 min", note: "Around the Aerocity loop" },
      { place: "Worldmark 1, 2 & 3", time: "3–5 min", note: "Good for a lunch-break session" },
      { place: "Aerocity metro station", time: "5 min walk", note: "Airport Express Line" },
      { place: "IGI Airport Terminal 3", time: "10–12 min", note: "Via NH-48" },
      { place: "IGI Airport Terminal 1", time: "15–20 min", note: "Domestic flights" },
    ],
  },

  gettingHere: [
    {
      icon: "plane",
      title: "Straight from the airport",
      desc: "From Terminal 3, take Airport Road towards Aerocity and ask for Asset No. 6 — around 10–12 minutes outside rush hour.",
    },
    {
      icon: "metro",
      title: "By Airport Express metro",
      desc: "Get off at Aerocity station; the spa is a five-minute walk into the hospitality district.",
    },
    {
      icon: "bed",
      title: "Or stay in your hotel",
      desc: "Book an in-room session and a therapist comes to you. WhatsApp your hotel name to check availability.",
    },
  ],

  guide: {
    eyebrow: "Aerocity spa guide",
    title: "Hotel spa or day spa in Aerocity? How to choose",
    standfirst:
      "Most Aerocity hotels have a spa of their own, so why book a day spa instead? It usually comes down to hours, choice and how much time you have before a flight.",
    sections: [
      {
        heading: "Hours: when you can actually go",
        paras: [
          "Hotel spa hours vary, and international flights land in Delhi at every hour. A body coming off a long-haul flight at 2 AM needs a massage as much as one arriving at lunchtime, and a 24-hour spa in Aerocity covers both without a closing time to race.",
        ],
      },
      {
        heading: "Choice: a specialist for each technique",
        paras: [
          "At a dedicated day spa you choose the technique — Russian, Swedish, deep tissue, Thai, Balinese, aromatherapy or hot stone — and are matched with a therapist who works in it. If you already know what helps your back, that matters.",
        ],
      },
      {
        heading: "Timing a massage around a flight",
        paras: [
          "With under two hours, choose a 45–60 minute head, neck & shoulder or full body session and skip the steam. With three to four hours, 90 minutes plus a shower is comfortable. On an overnight layover, a long session in the small hours beats an airport bench.",
        ],
      },
    ],
    takeaways: [
      "Open 24 hours, a few minutes from the Aerocity hotels.",
      "Russian or deep tissue for stiffness; Swedish or aromatherapy for sleep.",
      "Share your flight time when booking so the session ends with time to spare.",
    ],
  },

  faqs: [
    {
      q: "Where exactly is The Russian Spa Center?",
      a: `${ADDRESS_ONE_LINE} — inside the Aerocity hospitality district, a short walk from Aerocity metro station and about 10 minutes from IGI Terminal 3.`,
    },
    {
      q: "Is there a spa in Aerocity open 24 hours?",
      a: `Yes. The Russian Spa Center at ${ADDRESS_SHORT} is open 24 hours a day, 7 days a week, including public holidays, with the same rates at every hour.`,
    },
    {
      q: "What is the price of a body massage in Aerocity?",
      a: `${PRICE_SUMMARY} In-room hotel sessions are quoted on WhatsApp.`,
    },
    {
      q: "Can a therapist come to my Aerocity hotel room?",
      a: "Yes, subject to availability. A certified therapist brings a massage table, fresh linen and oils. Send your hotel name and preferred time on WhatsApp to confirm.",
    },
    {
      q: "Which massage is best after a long flight?",
      a: "A full body or Russian massage focused on the hips, lower back and calves, where hours of sitting cause stiffness. Drink water afterwards, and add steam beforehand if you have time.",
    },
    {
      q: "Can I book a couple massage in Aerocity?",
      a: "Yes. Couple massage takes place in a private double room with two therapists side by side, and each guest chooses their own style and pressure.",
    },
  ],

  geo: { lat: 28.5509, lng: 77.1215 },
  areaServedName: "Aerocity, New Delhi",
  containedIn: "New Delhi",
};
