import type { LocationContent } from "../lib/location";
import { PRICE_SUMMARY } from "../lib/services";
import { ADDRESS, ADDRESS_ONE_LINE, PHONE_DISPLAY, STATS } from "../lib/site";

/** "Block-Asset No. 6": the short form of the street address, read from site.ts. */
const ASSET = ADDRESS.street.split(",")[0];
const stat = (label: string) => STATS.find((s) => s.label === label)!;

/**
 * Rohini: a residential part of Delhi. Primary keyword: "russian spa in rohini".
 * The premises is in Aerocity, not Rohini, so the copy never claims a Rohini
 * address, a travel time or local landmarks: none were verified. Its angle is
 * the one Rohini searchers need: what a professional session includes, how to
 * judge a massage centre, and how to book (spa visit, or a home visit checked
 * case by case).
 *
 * TODO(confirm): whether home spa visits cover Rohini (and which sectors).
 * TODO(confirm): whether any of the "24+ outlets" in site.ts STATS is in or near Rohini.
 * TODO(confirm): travel times from Rohini; until then `nearby.rows` stays empty.
 */
export const ROHINI: LocationContent = {
  path: "/spa-in-rohini/",
  areaName: "Rohini",
  breadcrumb: "Spa in Rohini",

  seo: {
    title: "Russian Spa in Rohini | Full Body Massage, Open 24x7",
    description:
      "Russian spa in Rohini, Delhi: book a body massage in a private room at our 24x7 spa, with certified therapists and published prices. Message us to book.",
    ogTitle: "Russian Spa in Rohini — Professional Massage, Private Rooms, 24x7",
    ogDescription:
      "Russian, full body, Swedish, deep tissue and Thai massage for Rohini guests: certified therapists, private rooms and published prices, open 24 hours.",
    keywords: [
      "russian spa in rohini",
      "spa in rohini",
      "body massage in rohini",
      "best spa in rohini",
      "full body massage in rohini",
      "massage center in rohini",
      "professional spa services in rohini",
    ],
  },

  hero: {
    eyebrow: "For guests from Rohini · Open 24×7",
    h1Lead: "",
    h1Highlight: "Russian Spa in Rohini",
    h1Tail: ": Professional Massage, Booked Your Way",
    lead: [
      "Searching for a Russian spa in Rohini with clear prices and a professional setting? The Russian Spa Center is a 24-hour day spa in Aerocity, New Delhi, where certified Russian and Indian therapists give Russian, full body, Swedish, deep tissue and Thai massage in private rooms.",
      "Pick an hour that suits you, or send your sector on WhatsApp to ask about a home visit.",
    ],
    image: "spa-lounge-robe",
    imageAlt: "Smiling guest in a white robe sitting on a massage table in a private treatment room, ready for a session booked from Rohini",
    facts: [
      { value: "24×7", label: "Open every day" },
      { value: stat("Massages & treatments").value, label: "Massages & treatments" },
      { value: stat("Years of experience").value, label: "Years of experience" },
      { value: "Private", label: "Room for every session" },
    ],
  },

  quickAnswer: {
    q: "Where can guests from Rohini book a Russian massage?",
    a: `The Russian Spa Center is a professional day spa at ${ASSET}, Aerocity, New Delhi, open 24 hours a day. Guests from Rohini can book Russian, full body, Swedish, deep tissue, Thai or couple massage in a private room at published prices, or WhatsApp their sector to ask about a home visit.`,
  },

  intro: {
    eyebrow: "For Rohini residents",
    title: "Spa in Rohini: what we offer and where we are",
    paras: [
      "Families, working professionals and couples across Rohini's sectors all search for the same thing: a massage that is professional, private and fairly priced. Searches for a Russian spa in Rohini often return listings that are hard to compare, with no street address, no rate card and no clear idea of what happens in the room. This page sets out plainly what we offer, so you can decide before you message anyone.",
      `Our day spa is at ${ASSET}, Aerocity, and every in-spa session described here takes place there. You get a closed treatment room, fresh linen for every guest, a shower, and a therapist who asks about pressure and problem areas before starting. See the [spa in Aerocity](/spa-in-aerocity/) page for the rooms and facilities.`,
      "Would you rather stay at home? Home visits depend on your location and on therapist availability, so send your Rohini address and preferred time on WhatsApp and we will tell you honestly whether a therapist can come.",
    ],
  },

  highlightsTitle: "Why Rohini guests book with us",
  highlights: [
    {
      icon: "clock",
      title: "Open 24 hours, every day",
      desc: "Early morning, late evening or Sunday: the rate is the same at every hour.",
    },
    {
      icon: "badge",
      title: "Certified therapists",
      desc: "Russian and Indian therapists trained in Russian, Swedish, deep tissue and Thai technique.",
    },
    {
      icon: "wallet",
      title: "Prices published up front",
      desc: "The rate card is online, so you know the cost before you leave Rohini.",
    },
    {
      icon: "lock",
      title: "Private rooms only",
      desc: "Every session is in a closed room with fresh linen and a shower.",
    },
  ],

  bodyMassage: {
    eyebrow: "Choosing a session",
    title: "Body massage in Rohini: choosing the right session",
    paras: [
      "Most people looking for a body massage in Rohini want one of three things: to loosen a back that has spent the week in an office chair, to sleep better, or to spend a relaxed couple of hours with a partner. The technique matters more than the name on the menu, so here is how our treatments match those needs.",
      "If you sit at a desk or drive a lot, deep tissue or Russian massage works into the neck, shoulders and lower back. If you simply want to switch off, Swedish or aromatherapy is slower and lighter. Thai massage keeps you clothed and stretches you out.",
    ],
    points: [
      { title: "Describe the problem, not just the name", text: "Say “stiff shoulders” or “I can't sleep” and we will suggest a technique." },
      { title: "Choose your pressure", text: "Light, medium or firm, and you can change it during the session." },
      { title: "Make a planned visit count", text: "Guests who travel in often book 90 or 120 minutes rather than 60." },
      { title: "Mention any health conditions", text: "Blood pressure, pregnancy, injuries or recent surgery change what is safe." },
    ],
  },

  treatmentsTitle: "Full body massage and the full menu for Rohini guests",
  treatmentsIntro:
    "Every treatment below is available at our Aerocity spa at any hour. To ask about a home visit in Rohini, message us with your address first.",
  treatments: [
    { id: "full-body", note: "The usual first booking from Rohini: warm oil from scalp to feet, at the pressure you choose." },
    { id: "russian", note: "Firm, brisk and warming: the classical technique most people have in mind when they look for a Russian spa in Rohini." },
    { id: "deep-tissue", note: "Slow, firm work for the office-chair back and the shoulders that carry a working week." },
    { id: "swedish", note: "Light, gliding strokes, and the gentle choice for a first professional massage." },
    { id: "thai", note: "Oil-free and fully clothed, with assisted stretches that leave you alert rather than sleepy." },
    { id: "aromatherapy", note: "Essential oils chosen for your mood, for evenings when the goal is a good night's sleep." },
    { id: "couple", note: "Two therapists in a private double room, for an anniversary, a birthday or a planned day out." },
    { id: "hotel-home", note: "Home visits depend on location and timing. WhatsApp your Rohini address to check before you plan around one." },
  ],

  russianSpa: {
    eyebrow: "Russian massage",
    title: "Looking for a Russian spa in Rohini? What the technique involves",
    paras: [
      "A genuine Russian spa is defined by its technique, not its name. Russian massage follows a classical sequence of stroking, kneading, friction, percussion and vibration, aimed at warming the muscles and improving circulation. It is firmer and brisker than Swedish massage.",
      "When you book, say that you want the Russian technique specifically, and tell us the pressure you prefer. To read more about the treatment and how a session runs, see our guide to the [Russian spa in Mahipalpur](/), next to Aerocity.",
    ],
    image: "spa-candle-relaxation",
    imageAlt: "Guest resting face-down on a massage table in a candle-lit treatment room, for spa guests from Rohini",
  },

  nearby: {
    title: "Getting from Rohini to the spa",
    intro: `Our address is ${ADDRESS_ONE_LINE}. Travel time from Rohini depends on your sector, your route and the time of day, so check live directions before you leave.`,
    // TODO(confirm): travel times from Rohini sectors. Left empty on purpose: no times were verified.
    rows: [],
  },

  gettingHere: [
    {
      icon: "route",
      title: "Check live directions",
      desc: "Use “Get directions” on the map at the end of this page for the current route from your sector.",
    },
    {
      icon: "clock",
      title: "Choose your hour",
      desc: "We are open 24 hours, so you can book around your working day and the traffic.",
    },
    {
      icon: "home",
      title: "Ask about a home visit",
      desc: "Send your Rohini address and preferred time on WhatsApp to check whether a therapist can come.",
    },
  ],

  guide: {
    eyebrow: "Rohini booking guide",
    title: "Choosing a massage center in Rohini: a practical checklist",
    standfirst:
      "Whether you are comparing a Russian spa in Rohini or anywhere else in Delhi, a few simple checks separate a professional spa from one you would rather not return to.",
    sections: [
      {
        heading: "What professional spa services in Rohini should include",
        paras: [
          "A professional session starts with a short consultation about pressure, injuries and health conditions. You change in private, stay covered with fresh linen throughout, and can stop or adjust the pressure whenever you like. The room should be clean and closed, with towels and a shower available. Pressure to buy extras is a reason to go elsewhere.",
        ],
      },
      {
        heading: "How to judge the best spa in Rohini for you",
        paras: [
          "Check for a fixed street address, prices published before you book, and staff who answer questions clearly on the phone. Read Google reviews rather than testimonials on a spa's own website, and on a first visit ask to see the room before the session begins.",
        ],
      },
      {
        heading: "What to send us when you book",
        paras: [
          "A short WhatsApp message saves time: the treatment you want (or the problem you want help with), your preferred date and time, the session length, and whether you are coming to the spa or asking about a home visit. Rates for each treatment are on our [price list](/#pricing), and our [spa in Delhi](/spa-in-delhi/) guide explains what a fair massage price should include.",
        ],
      },
    ],
    takeaways: [
      "If you want a Russian spa in Rohini, our day spa is in Aerocity and open 24 hours; home visits are confirmed case by case.",
      "A professional session includes a consultation, a private room, fresh linen and a shower.",
      "Judge a spa by its street address, published prices and Google reviews.",
      "When booking, share the treatment, time, length and any health conditions.",
    ],
  },

  faqs: [
    {
      q: "Is there a Russian spa in Rohini?",
      a: "The Russian Spa Center's day spa is in Aerocity, New Delhi, and offers Russian massage by certified therapists 24 hours a day. Guests from Rohini can visit us there, or send their address on WhatsApp to ask whether a home visit is possible.",
    },
    {
      q: "What is the price of a full body massage in Rohini?",
      a: `At our Aerocity spa, ${PRICE_SUMMARY.charAt(0).toLowerCase()}${PRICE_SUMMARY.slice(1)} If a home visit in Rohini is possible, its rate is quoted on WhatsApp before you confirm.`,
    },
    {
      q: "Do you offer home spa visits in Rohini?",
      a: "Home visits depend on your location and on therapist availability. Send your Rohini address, preferred time and treatment on WhatsApp, and we will confirm whether a therapist can come, and the rate, before you book.",
    },
    {
      q: "What are your opening hours?",
      a: "The spa is open 24 hours a day, 7 days a week, including Sundays and public holidays. There is no night surcharge, so an early-morning or late-night session costs the same as one in the afternoon.",
    },
    {
      q: "How far is the spa from Rohini?",
      a: `The spa is at ${ADDRESS_ONE_LINE}. Travel time from Rohini depends on your sector, your route and the traffic, so check live directions on Google Maps before you set out.`,
    },
    {
      q: "How do I book a massage from Rohini?",
      a: `Send a WhatsApp message or call ${PHONE_DISPLAY} with the treatment, date, time and session length you want. We confirm availability and the price before your booking is final.`,
    },
    {
      q: "What is included in a spa session?",
      a: "Every session includes a short consultation, a private room, fresh linen and towels, quality oils and a shower. You can ask for lighter or firmer pressure at any time.",
    },
    {
      q: "Which payment methods do you accept?",
      a: "Cash, UPI, and debit or credit cards. The price is confirmed before your session starts.",
    },
  ],

  // TODO(confirm): approximate centre of Rohini, used only for `areaServed` in JSON-LD.
  geo: { lat: 28.7495, lng: 77.0565 },
  areaServedName: "Rohini, Delhi",
  containedIn: "Delhi",
};
