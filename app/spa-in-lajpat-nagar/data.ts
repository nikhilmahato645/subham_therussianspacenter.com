import type { LocationContent } from "../lib/location";
import { FIRST_VISIT_OFFER, PRICE_SUMMARY, formatINR } from "../lib/services";
import { ADDRESS, ADDRESS_ONE_LINE, PHONE_DISPLAY, STATS } from "../lib/site";

/** "Block-Asset No. 6": the short form of the street address, read from site.ts. */
const ASSET = ADDRESS.street.split(",")[0];
const stat = (label: string) => STATS.find((s) => s.label === label)!;
const OFFER = formatINR(FIRST_VISIT_OFFER.price);

/**
 * Lajpat Nagar, Delhi. Primary keyword: "spa in lajpat nagar".
 * The premises is in Aerocity, not Lajpat Nagar: the copy never claims a local
 * branch, a travel time, a metro route or a landmark (none were verified).
 * Angle: the first professional massage — what happens, what it costs, how to
 * book — which no other location page covers in depth.
 *
 * TODO(confirm): whether home spa visits cover Lajpat Nagar.
 * TODO(confirm): travel time from Lajpat Nagar; until then `nearby.rows` stays empty.
 */
export const LAJPAT_NAGAR: LocationContent = {
  path: "/spa-in-lajpat-nagar/",
  areaName: "Lajpat Nagar",
  breadcrumb: "Spa in Lajpat Nagar",

  seo: {
    title: "Spa in Lajpat Nagar | Russian & Full Body Massage, 24x7",
    description:
      "Spa in Lajpat Nagar? Book a full body massage at our 24-hour Aerocity spa, with a first-visit offer and private rooms. WhatsApp us to check a time today.",
    ogTitle: "Spa in Lajpat Nagar — Your First Professional Massage, Explained",
    ogDescription:
      "Full body, Russian, Swedish and Thai massage for Lajpat Nagar guests at our 24-hour Aerocity day spa: private rooms, published prices, first-visit offer.",
    keywords: [
      "spa in lajpat nagar",
      "body massage in lajpat nagar",
      "full body massage in lajpat nagar",
      "russian spa in lajpat nagar",
      "massage centre in lajpat nagar",
      "best spa in lajpat nagar",
    ],
  },

  hero: {
    eyebrow: "For guests from Lajpat Nagar · Open 24×7",
    h1Lead: "",
    h1Highlight: "Spa in Lajpat Nagar",
    h1Tail: ": A First Massage Done Properly",
    lead: [
      "Looking for a spa in Lajpat Nagar that explains what happens before you book? The Russian Spa Center is a 24-hour day spa in Aerocity, New Delhi, where certified therapists give full body, Russian, Swedish and Thai massage in private rooms at published prices.",
      "First time at a professional spa? Mention the first-visit offer when you message us.",
    ],
    image: "banner-russian-massage-therapist",
    imageAlt:
      "Therapist gently massaging the neck and shoulders of a guest lying face-up under a white towel, for first-time guests from Lajpat Nagar",
    facts: [
      { value: OFFER, label: "First-visit offer from" },
      { value: "24×7", label: "Open every day" },
      { value: stat("Years of experience").value, label: "Years of experience" },
      { value: "Private", label: "Room for every session" },
    ],
  },

  quickAnswer: {
    q: "Where can guests from Lajpat Nagar book a professional massage?",
    a: `The Russian Spa Center is a day spa at ${ASSET}, Aerocity, New Delhi, open 24 hours. Guests from Lajpat Nagar can book full body, Russian, Swedish or Thai massage in a private room, with a first-visit offer from ${OFFER}. Home visits depend on location: WhatsApp your address to check.`,
  },

  intro: {
    eyebrow: "For Lajpat Nagar residents",
    title: "Spa in Lajpat Nagar for first-timers: what we offer, and where",
    paras: [
      "Plenty of people in Lajpat Nagar have never had a professional massage, often because they do not know what happens in the room or what it will cost. This page answers both questions first, in plain language.",
      `We are not in Lajpat Nagar. Our day spa is at ${ASSET}, Aerocity, and every in-spa session on this page takes place there, in a closed room with fresh linen and a shower. The [spa in Aerocity](/spa-in-aerocity/) page shows the rooms and facilities.`,
      "Would you rather not travel? Home visits depend on location and therapist availability, so WhatsApp your Lajpat Nagar address and we will tell you honestly whether one is possible.",
    ],
  },

  highlightsTitle: "Why first-time guests from Lajpat Nagar book with us",
  highlights: [
    {
      icon: "wallet",
      title: "A first-visit price",
      desc: `${FIRST_VISIT_OFFER.note}`,
    },
    {
      icon: "lock",
      title: "Private rooms only",
      desc: "Every session is in a closed room, and you stay covered with fresh linen throughout.",
    },
    {
      icon: "badge",
      title: "Certified therapists",
      desc: "Russian and Indian therapists who ask about pressure and health before they start.",
    },
    {
      icon: "clock",
      title: "Any hour, same rate",
      desc: "Open 24 hours with no night surcharge, so you can pick the time that suits you.",
    },
  ],

  bodyMassage: {
    eyebrow: "Your first session",
    title: "Body massage in Lajpat Nagar: what happens on a first visit",
    paras: [
      "A first body massage is simpler than most people expect. A therapist asks about pressure, injuries and health conditions, and you change in private. You lie under fresh linen, with only the area being worked on uncovered, and can ask for lighter or firmer pressure at any point.",
      "Afterwards you can shower and sit for a few minutes before heading home. The price is confirmed before you start, and nothing extra is added without your agreement.",
    ],
    points: [
      { title: "Start with 60 or 90 minutes", text: "Long enough to relax, short enough for a first try." },
      { title: "Choose a gentle technique", text: "Swedish or full body at medium pressure suits most first-timers." },
      { title: "Speak up about pressure", text: "Therapists expect feedback; saying “lighter, please” is normal." },
      { title: "Mention health conditions", text: "Blood pressure, pregnancy, injuries or recent surgery change what is safe." },
    ],
  },

  treatmentsTitle: "Looking for a full body massage in Lajpat Nagar? Start with these",
  treatmentsIntro:
    "Every treatment below is available at our Aerocity spa at any hour. Not sure? Tell us how you feel and we will suggest one.",
  treatments: [
    { id: "full-body", note: "The safest first booking: warm oil from scalp to feet, at a pressure you choose and can change." },
    { id: "swedish", note: "Long, gliding strokes at light to medium pressure: the gentlest introduction." },
    { id: "russian", note: "Brisker and firmer than Swedish. Better as a second visit, once you know the pressure you like." },
    { id: "aromatherapy", note: "Slow and calming, with essential oils chosen for your mood; a good choice if sleep is the goal." },
    { id: "thai", note: "No oil and fully clothed, with assisted stretches; for guests who would rather not undress." },
    { id: "deep-tissue", note: "Firm work on knots in the neck and lower back, if a stiff back is why you are booking." },
    { id: "couple", note: "Two therapists in one private room, if you would like a friend or partner beside you on a first visit." },
    { id: "hotel-home", note: "Home visits depend on location and timing. WhatsApp your Lajpat Nagar address to check first." },
  ],

  russianSpa: {
    eyebrow: "Russian massage",
    title: "Russian spa in Lajpat Nagar searches: what the technique really is",
    paras: [
      "Russian massage is a technique, not a type of venue. It follows a classical sequence of stroking, kneading, friction, percussion and vibration, aimed at warming the muscles and lifting circulation. It feels brisk and firm, so many guests try a full body or Swedish session first and book the Russian technique on a later visit.",
      "When you book, ask for the Russian technique by name and say how firm you like it. For more on how a session runs, see our page on the [Russian spa in Mahipalpur](/), next to Aerocity.",
    ],
    image: "choose-after-flight",
    imageAlt:
      "Therapist kneading the upper back of a guest lying face-down on a white towel, for guests from Lajpat Nagar",
  },

  nearby: {
    title: "Getting from Lajpat Nagar to the spa",
    intro: `Our address is ${ADDRESS_ONE_LINE}. Travel time from Lajpat Nagar depends on your route and the time of day, so check live directions before you leave.`,
    // TODO(confirm): travel time from Lajpat Nagar. Left empty on purpose: nothing was verified.
    rows: [],
  },

  gettingHere: [
    {
      icon: "route",
      title: "Check live directions",
      desc: "Use “Get directions” on the map further down this page for the current route from your street.",
    },
    {
      icon: "clock",
      title: "Pick a quieter hour",
      desc: "We are open 24 hours, so a first visit can be early morning or late evening if that suits you.",
    },
    {
      icon: "home",
      title: "Ask about a home visit",
      desc: "Send your Lajpat Nagar address and preferred time on WhatsApp to check whether a therapist can come.",
    },
  ],

  guide: {
    eyebrow: "First-visit guide",
    title: "Choosing a massage centre in Lajpat Nagar: a first-timer's checklist",
    standfirst:
      "Whichever spa in Lajpat Nagar or across Delhi you are weighing up, a few checks before you book tell you more than its photos do. They apply to us too.",
    sections: [
      {
        heading: "What a first visit should cost",
        paras: [
          `${PRICE_SUMMARY} The first-visit price applies to your first session only; mention it when you book. The full [price list](/#pricing) shows every rate, and the same rate applies at any hour.`,
        ],
      },
      {
        heading: "What is the best spa in Lajpat Nagar for a first-timer?",
        paras: [
          "The one that makes you comfortable before you arrive. Look for a fixed street address, prices published before you book, and staff who answer questions clearly. Read Google reviews rather than testimonials on a spa's own site, and ask to see the room first. If anyone pushes extras, leave.",
        ],
      },
      {
        heading: "What to send when you book",
        paras: [
          "One WhatsApp message is enough: the treatment, your preferred date and time, the session length, and whether it is your first visit. Our [spa in Delhi](/spa-in-delhi/) guide explains what a fair session should include, and the [spa in Vasant Kunj](/spa-in-vasant-kunj/) page covers booking for two.",
        ],
      },
    ],
    takeaways: [
      "Searching for a spa in Lajpat Nagar? Ours is in Aerocity, open 24 hours.",
      `First-time guests can ask for the first-visit offer from ${OFFER}.`,
      "Start with 60–90 minutes of full body or Swedish massage at medium pressure.",
      "Home visits to Lajpat Nagar are checked case by case on WhatsApp.",
    ],
  },

  faqs: [
    {
      q: "Is there a spa in Lajpat Nagar run by The Russian Spa Center?",
      a: "No. Our only day spa is in Aerocity, New Delhi, and it is open 24 hours. Guests from Lajpat Nagar visit us there, or send their address on WhatsApp to ask whether a home visit is possible.",
    },
    {
      q: "How much does a full body massage cost for a first visit?",
      a: `${PRICE_SUMMARY} Mention the first-visit offer when you book, and the price is confirmed before your session starts.`,
    },
    {
      q: "I have never had a massage. Which one should I book?",
      a: "A 60- or 90-minute full body or Swedish massage at medium pressure. Both are gentle and let you find the pressure you like before trying firmer techniques such as Russian or deep tissue.",
    },
    {
      q: "Do you offer home massage in Lajpat Nagar?",
      a: "It depends on your location and therapist availability. Send your Lajpat Nagar address, preferred time and treatment on WhatsApp, and we will confirm whether a therapist can come, and the rate, before you book.",
    },
    {
      q: "How far is the spa from Lajpat Nagar?",
      a: `The spa is at ${ADDRESS_ONE_LINE}. Travel time depends on your route and the traffic, so check live directions on Google Maps before you set out.`,
    },
    {
      q: "How do I book from Lajpat Nagar?",
      a: `Send a WhatsApp message or call ${PHONE_DISPLAY} with the treatment, date, time and session length. We confirm availability and the price before your booking is final.`,
    },
    {
      q: "What is included in a session?",
      a: "A short consultation, a private room, fresh linen and towels, quality oils and a shower. You can change the pressure at any time.",
    },
  ],

  // TODO(confirm): approximate centre of Lajpat Nagar, used only for `areaServed` in JSON-LD.
  geo: { lat: 28.5677, lng: 77.2433 },
  areaServedName: "Lajpat Nagar, New Delhi",
  containedIn: "New Delhi",
};
