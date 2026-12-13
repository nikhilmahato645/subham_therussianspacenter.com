import type { LocationContent } from "../lib/location";
import { PRICE_SUMMARY } from "../lib/services";
import { ADDRESS, ADDRESS_ONE_LINE, PHONE_DISPLAY } from "../lib/site";

/** "Block-Asset No. 6": the short form of the street address, read from site.ts. */
const ASSET = ADDRESS.street.split(",")[0];

/**
 * Noida (Uttar Pradesh). Primary keyword: "spa in noida". The premises is in
 * Aerocity, Delhi, not Noida, so the copy says so plainly and never claims a
 * Noida address, travel time or landmark. Angle: crossing into Delhi for a
 * professional spa, pairing a session with a flight from IGI (the only
 * distance used is the business's own "about 10 minutes from Terminal 3"),
 * and massage for long working days.
 *
 * TODO(confirm): whether home spa visits cover Noida (and which sectors).
 * TODO(confirm): whether any of the "24+ outlets" in site.ts STATS is in Noida.
 * TODO(confirm): travel times from Noida; until then `nearby.rows` stays empty.
 */
export const NOIDA: LocationContent = {
  path: "/spa-in-noida/",
  areaName: "Noida",
  breadcrumb: "Spa in Noida",

  seo: {
    title: "Spa in Noida | Russian Massage & Private Rooms, Open 24x7",
    description:
      "Looking for a spa in Noida? Book a body massage in a private room at our 24x7 Delhi spa near IGI Airport, with certified therapists. WhatsApp us to book.",
    ogTitle: "Spa in Noida — A 24-Hour Delhi Spa Near IGI Airport",
    ogDescription:
      "Russian, full body and deep tissue massage for guests from Noida: private rooms, certified therapists and published prices, near IGI Airport.",
    keywords: [
      "spa in noida",
      "russian spa in noida",
      "body massage in noida",
      "full body massage in noida",
      "best spa in noida",
      "massage center in noida",
    ],
  },

  hero: {
    eyebrow: "For guests from Noida · Open 24×7",
    h1Lead: "Looking for a",
    h1Highlight: "Spa in Noida",
    h1Tail: "? Professional Massage in Delhi, Open 24 Hours",
    lead: [
      "If you are searching for a spa in Noida and happy to cross into Delhi for the right one, The Russian Spa Center is a 24-hour day spa in Aerocity, near IGI Airport, with certified Russian and Indian therapists and private rooms.",
      "Flying out of IGI? Book a session around your flight, or WhatsApp your Noida address to ask about a home visit.",
    ],
    image: "hero-relaxing-spa-delhi",
    imageAlt: "Smiling guest with eyes closed while a therapist massages her shoulder, for spa guests travelling from Noida",
    facts: [
      { value: "24×7", label: "Open every day" },
      { value: "~10 min", label: "From IGI Terminal 3" },
      { value: "Private", label: "Room for every session" },
      { value: "₹0", label: "Night surcharge" },
    ],
  },

  quickAnswer: {
    q: "Where can Noida residents book a professional massage at any hour?",
    a: `The Russian Spa Center is a day spa at ${ASSET}, Aerocity, New Delhi, about 10 minutes from IGI Airport Terminal 3 and open 24 hours a day. Guests from Noida can book Russian, full body, deep tissue, Swedish, Thai or couple massage in a private room at published prices.`,
  },

  intro: {
    eyebrow: "For Noida residents",
    title: "Spa in Noida: where we are, and when the trip makes sense",
    paras: [
      `Noida is in Uttar Pradesh, across the border from Delhi, and our spa is on the Delhi side, in Aerocity. We say that up front because a search for a spa in Noida can show listings that never make clear where they actually are. Our day spa is at ${ASSET}, Aerocity, and every in-spa session on this page takes place there.`,
      "So when is the trip worth it? When you want a professional setting rather than simply the nearest option: a closed treatment room, fresh linen for every guest, a shower, certified therapists and a rate card you can read before you leave home. See the rooms on our [spa in Aerocity](/spa-in-aerocity/) page.",
      "We cannot promise home visits to every address in Noida. Send your sector and preferred time on WhatsApp and we will tell you straight away whether a therapist can come.",
    ],
  },

  highlightsTitle: "Why Noida guests book with us",
  highlights: [
    {
      icon: "plane",
      title: "Close to IGI Airport",
      desc: "About 10 minutes from Terminal 3, so a massage fits before or after a flight.",
    },
    {
      icon: "clock",
      title: "Any hour, one rate",
      desc: "Open 24 hours, with no night surcharge.",
    },
    {
      icon: "briefcase",
      title: "Made for long workdays",
      desc: "Deep tissue and Russian massage for neck, shoulder and lower-back tension.",
    },
    {
      icon: "wallet",
      title: "Prices you can check first",
      desc: "The full rate card is online before you set out.",
    },
  ],

  bodyMassage: {
    eyebrow: "Massage for working life",
    title: "Body massage in Noida: what long working days need",
    paras: [
      "Many people who search for a body massage in Noida describe the same pattern: hours at a desk or on calls, a tight neck by Thursday and a lower back that complains after a long drive. That kind of stiffness responds best to focused, firmer work rather than a generic relaxation session.",
      "Deep tissue targets the knots under the shoulder blades and along the spine. Russian massage is brisker and warms the whole back. A full body massage is the all-rounder when you are simply worn out, and Swedish or aromatherapy gives a lighter, slower session if firm pressure is not for you.",
    ],
    points: [
      { title: "Screen neck and shoulders", text: "Head, neck and shoulder work, or deep tissue for older knots." },
      { title: "Lower back after driving", text: "Slow, firm pressure along the spine and hips." },
      { title: "A week of poor sleep", text: "Aromatherapy or Swedish at light pressure, best booked in the evening." },
      { title: "Before a long flight", text: "A 60-minute session that loosens you up without leaving you drowsy." },
    ],
  },

  treatmentsTitle: "Full body massage and other treatments for Noida guests",
  treatmentsIntro:
    "All of these are available at our Aerocity spa at any hour. If you want a home visit in Noida, check with us on WhatsApp first.",
  treatments: [
    { id: "full-body", note: "The all-rounder for a worn-out week: warm oil from scalp to feet at the pressure you choose." },
    { id: "deep-tissue", note: "Firm, slow work for desk-bound shoulders and a lower back that has spent too long in traffic." },
    { id: "russian", note: "Brisk and warming, and the technique most people mean when they search for a Russian spa in Noida." },
    { id: "head-shoulder", note: "30 or 45 minutes on the scalp, neck and upper shoulders, where screen time collects." },
    { id: "swedish", note: "Gentle, gliding strokes, and the easy introduction if you have never had a professional massage." },
    { id: "aromatherapy", note: "Essential oils and slow strokes for the evenings when sleep is the real goal." },
    { id: "couple", note: "Two therapists and one private double room: a weekend plan worth crossing the border for." },
    { id: "hotel-home", note: "Home visits in Noida are confirmed address by address. WhatsApp yours before planning around one." },
  ],

  russianSpa: {
    eyebrow: "Russian massage",
    title: "Russian spa in Noida searches: what the technique really is",
    paras: [
      "Russian massage comes from a classical school used in sports recovery. The therapist works through stroking, kneading, friction, percussion and vibration in a set order, warming the muscles first and then working deeper. The aim is better circulation and looser muscles.",
      "If that is what you want, ask for the Russian technique by name when you book and say how firm you like it. Our guide to the [Russian spa in Mahipalpur](/) explains the treatment in more detail, and the [spa in Delhi](/spa-in-delhi/) page covers what a fair massage price should include.",
    ],
    image: "choose-back-pain",
    imageAlt: "Therapist's hands working warm oil into a guest's upper back, for massage guests travelling from Noida",
  },

  nearby: {
    title: "Getting from Noida to the spa",
    intro: `Our address is ${ADDRESS_ONE_LINE}, about 10 minutes from IGI Airport Terminal 3. Travel time from Noida depends on your sector, your route and the hour, so check live directions before you leave.`,
    // TODO(confirm): travel times from Noida sectors. Left empty on purpose: none were verified.
    rows: [],
  },

  gettingHere: [
    {
      icon: "route",
      title: "Check live directions",
      desc: "Tap “Get directions” on the map at the end of this page for today's route from your sector.",
    },
    {
      icon: "plane",
      title: "Pair it with a flight",
      desc: "The spa is about 10 minutes from Terminal 3, so book a slot before check-in or after landing.",
    },
    {
      icon: "home",
      title: "Ask about a home visit",
      desc: "Send your Noida address and preferred time on WhatsApp to check availability.",
    },
  ],

  guide: {
    eyebrow: "Noida planning guide",
    title: "Planning a spa visit from Noida: three practical tips",
    standfirst:
      "A spa trip from Noida works best when it is planned rather than squeezed in.",
    sections: [
      {
        heading: "Turning an airport trip into a spa visit",
        paras: [
          "If you are flying from IGI, a massage before a long flight loosens the back and legs ahead of hours in a seat, and one after landing helps you reset before the drive home. Allow plenty of time for check-in, choose 60 minutes if your schedule is tight, and tell us your flight time when you book so we can suggest a realistic slot.",
        ],
      },
      {
        heading: "How do you judge the best spa in Noida for you?",
        paras: [
          "Distance is only one factor. A massage center in Noida that is five minutes away is no bargain if it cannot tell you its prices or show you a clean, private room. Before you book anywhere, ask three questions: what exactly is included, what the therapist is trained in, and what happens if you want the pressure changed. Clear, confident answers are a good sign.",
        ],
      },
      {
        heading: "Making the trip worth it",
        paras: [
          "Because you are crossing the city, consider a longer session of 90 or 120 minutes, or add a body scrub before your massage. Rates for every option are on our [price list](/#pricing).",
        ],
      },
    ],
    takeaways: [
      "Our day spa is in Aerocity, Delhi, about 10 minutes from IGI Airport Terminal 3.",
      "Pair a session with a flight, or book a longer one to make the trip worthwhile.",
      "Ask any spa what is included, what the therapist is trained in and how pressure is handled.",
      "Home visits in Noida are confirmed address by address on WhatsApp.",
    ],
  },

  faqs: [
    {
      q: "Is there a Russian spa in Noida?",
      a: "The Russian Spa Center's day spa is in Aerocity, New Delhi, and offers Russian massage by certified therapists 24 hours a day. Guests from Noida can visit us there, or ask on WhatsApp whether a home visit is possible at their address.",
    },
    {
      q: "What is the price of a full body massage in Noida?",
      a: `At our Aerocity spa, ${PRICE_SUMMARY.charAt(0).toLowerCase()}${PRICE_SUMMARY.slice(1)} If a home visit in Noida is possible, its rate is confirmed on WhatsApp before you book.`,
    },
    {
      q: "Can I book a massage before or after a flight from IGI?",
      a: "Yes. The spa is about 10 minutes from IGI Airport Terminal 3 and open 24 hours, so you can book a session before check-in or after landing.",
    },
    {
      q: "Do you offer home spa visits in Noida?",
      a: "Home visits depend on your exact address and on therapist availability. Send your Noida sector, preferred time and treatment on WhatsApp, and we will confirm whether a therapist can come, and the rate, before you book.",
    },
    {
      q: "How long does it take to reach the spa from Noida?",
      a: `It depends on your sector, your route and the traffic. The spa is at ${ADDRESS_ONE_LINE}; check live directions on Google Maps before you set out.`,
    },
    {
      q: "What is included in a session?",
      a: "A short consultation about pressure and health, a private room, fresh linen and towels, quality oils and a shower. You can change the pressure or stop at any time.",
    },
    {
      q: "How do I book a massage from Noida?",
      a: `WhatsApp or call ${PHONE_DISPLAY} with your treatment, date, time and session length. We confirm availability and the price before the booking is final.`,
    },
  ],

  // TODO(confirm): approximate centre of Noida, used only for `areaServed` in JSON-LD.
  geo: { lat: 28.5355, lng: 77.391 },
  areaServedName: "Noida, Uttar Pradesh",
  containedIn: "Noida",
};
