import type { LocationContent } from "../lib/location";
import { PRICE_SUMMARY } from "../lib/services";
import { ADDRESS, ADDRESS_ONE_LINE, PHONE_DISPLAY, STATS } from "../lib/site";

/** "Block-Asset No. 6": the short form of the street address, read from site.ts. */
const ASSET = ADDRESS.street.split(",")[0];
const stat = (label: string) => STATS.find((s) => s.label === label)!;

/**
 * Vasant Kunj, Delhi. Primary keyword: "spa in vasant kunj".
 * The premises is in Aerocity, not Vasant Kunj: the copy never claims a local
 * branch, a travel time, a mall, a metro route or a landmark (none were verified).
 * Angle: booking for two — couple massage, occasions and planning a spa date.
 *
 * TODO(confirm): whether home spa visits cover Vasant Kunj. site.ts lists
 *   "Vasant Kunj" in AREAS_SERVED, but what that covers was not confirmed.
 * TODO(confirm): travel time from Vasant Kunj. app/spa-in-delhi/data.ts already
 *   shows "Vasant Kunj 12–15 min, via Mahipalpur"; it was not verified for this
 *   page, so `nearby.rows` stays empty.
 * TODO(confirm): couple massage price (not in PRICE_LIST, so it is quoted on WhatsApp).
 */
export const VASANT_KUNJ: LocationContent = {
  path: "/spa-in-vasant-kunj/",
  areaName: "Vasant Kunj",
  breadcrumb: "Spa in Vasant Kunj",

  seo: {
    title: "Spa in Vasant Kunj | Couple & Body Massage, Open 24x7",
    description:
      "Spa in Vasant Kunj? Book a couple massage for two at our 24-hour Aerocity spa: two therapists, one private room. WhatsApp us to plan your date and time.",
    ogTitle: "Spa in Vasant Kunj — Couple Massage and Spa Dates, Open 24 Hours",
    ogDescription:
      "Couple, full body, Russian and aromatherapy massage for Vasant Kunj guests at our 24-hour Aerocity day spa: private double room, published prices.",
    keywords: [
      "spa in vasant kunj",
      "couple massage in vasant kunj",
      "body massage in vasant kunj",
      "russian spa in vasant kunj",
      "spa near vasant kunj",
      "best spa in vasant kunj",
    ],
  },

  hero: {
    eyebrow: "For guests from Vasant Kunj · Open 24×7",
    h1Lead: "",
    h1Highlight: "Spa in Vasant Kunj",
    h1Tail: ": Couple Massage and Spa Time for Two",
    lead: [
      "Planning time at a spa in Vasant Kunj with a partner or a friend? The Russian Spa Center is a 24-hour day spa in Aerocity, New Delhi, where two certified therapists can work side by side in one private room, each at the pressure you choose.",
      "Tell us the occasion and the time on WhatsApp, and we will set the room up for two.",
    ],
    image: "couple-massage-aerocity",
    imageAlt:
      "Two guests lying side by side on massage tables while a therapist works on one guest's shoulders, for couples from Vasant Kunj",
    facts: [
      { value: "2", label: "Therapists, one room" },
      { value: "24×7", label: "Open every day" },
      { value: stat("Years of experience").value, label: "Years of experience" },
      { value: "Private", label: "Double room" },
    ],
  },

  quickAnswer: {
    q: "Where can couples from Vasant Kunj book a massage together?",
    a: `The Russian Spa Center is a day spa at ${ASSET}, Aerocity, New Delhi, open 24 hours. Guests from Vasant Kunj can book a couple massage with two therapists in one private room, each choosing their own technique and pressure. Home visits depend on location: WhatsApp your address to check.`,
  },

  intro: {
    eyebrow: "For Vasant Kunj couples",
    title: "Spa in Vasant Kunj plans for two: what we offer",
    paras: [
      "An anniversary, a birthday, a weekend without the children, or two friends who have earned an afternoon off: a massage for two is one of the simplest ways to mark it. What spoils it is uncertainty about the room, the price or whether you will actually be together.",
      `We are not in Vasant Kunj. Our day spa is at ${ASSET}, Aerocity, and every in-spa session here takes place there. A couple session uses one private double room with two tables, two therapists and a shower. The [spa in Aerocity](/spa-in-aerocity/) page shows the rooms.`,
      "Would you rather stay home? Home visits depend on location and therapist availability, so WhatsApp your Vasant Kunj address and we will tell you honestly whether it is possible.",
    ],
  },

  highlightsTitle: "Why Vasant Kunj couples book with us",
  highlights: [
    {
      icon: "lock",
      title: "One private double room",
      desc: "Two tables side by side, with the door closed for the whole session.",
    },
    {
      icon: "badge",
      title: "Two certified therapists",
      desc: "Each of you chooses your own technique and pressure.",
    },
    {
      icon: "clock",
      title: "Any hour, any day",
      desc: "Book a morning, a late evening or a public holiday at the same rate.",
    },
    {
      icon: "wallet",
      title: "Price agreed first",
      desc: "The couple rate is confirmed on WhatsApp before you book.",
    },
  ],

  bodyMassage: {
    eyebrow: "Planning a spa date",
    title: "Body massage in Vasant Kunj for two: planning the session",
    paras: [
      "A couple session is two individual massages at the same time, in the same room. You do not need to choose the same treatment: one of you can have a firm Russian massage while the other has a slow aromatherapy session, and both finish together.",
      "Book 90 or 120 minutes if you can. It leaves time to settle in, and you will not feel rushed when it ends. Arrive ten minutes early, and tell us about the occasion so the room is ready.",
    ],
    points: [
      { title: "Pick your own styles", text: "Each guest chooses a technique and a pressure." },
      { title: "Allow 90–120 minutes", text: "Longer sessions feel unhurried for both of you." },
      { title: "Share any health notes", text: "Pregnancy, injuries or blood pressure change what is safe." },
      { title: "Say what the occasion is", text: "An anniversary or birthday helps us plan the visit." },
    ],
  },

  treatmentsTitle: "Searching for a couple massage in Vasant Kunj? Our treatment menu",
  treatmentsIntro:
    "Every treatment below is available at our Aerocity spa at any hour, for one guest or for two side by side.",
  treatments: [
    { id: "couple", note: "Two therapists, one private double room, two sessions timed to finish together. Ask for the couple rate on WhatsApp." },
    { id: "aromatherapy", note: "Slow and fragrant, with essential oils you choose together; the most relaxed choice for a date." },
    { id: "full-body", note: "Warm oil from scalp to feet, at a pressure each of you sets for yourself." },
    { id: "russian", note: "Brisk and firm, for the partner who wants knots worked out rather than a nap." },
    { id: "swedish", note: "Long, gentle strokes; a good pick if one of you has never had a massage." },
    { id: "hot-stone", note: "Heated basalt stones along the back, warming on a cold Delhi evening." },
    { id: "body-scrub", note: "Exfoliation and a light massage before a wedding, party or photo shoot." },
    { id: "hotel-home", note: "Home visits depend on location and timing. WhatsApp your Vasant Kunj address to check first." },
  ],

  russianSpa: {
    eyebrow: "Russian massage",
    title: "Russian spa in Vasant Kunj searches: the technique, explained",
    paras: [
      "Russian massage is a technique: a classical sequence of stroking, kneading, friction, percussion and vibration that warms the muscles and lifts circulation. It is firmer and brisker than Swedish massage, and works well in a couple session when one guest wants deep work and the other wants something gentler.",
      "Ask for the Russian technique by name when you book. For more on how a session runs, see our page on the [Russian spa in Mahipalpur](/), next to Aerocity.",
    ],
    image: "oil-massage-shoulders",
    imageAlt:
      "Therapist's hands pressing into the shoulder blade of a guest lying face-down under a white towel, for guests from Vasant Kunj",
  },

  nearby: {
    title: "Getting from Vasant Kunj to the spa",
    intro: `Our address is ${ADDRESS_ONE_LINE}. Travel time from Vasant Kunj depends on your route and the time of day, so check live directions before you leave.`,
    // TODO(confirm): travel time from Vasant Kunj. Left empty on purpose: nothing was verified for this page.
    rows: [],
  },

  gettingHere: [
    {
      icon: "route",
      title: "Check live directions",
      desc: "Use “Get directions” on the map further down this page for the current route.",
    },
    {
      icon: "clock",
      title: "Arrive ten minutes early",
      desc: "Time to settle in means both sessions start together and nobody feels rushed.",
    },
    {
      icon: "home",
      title: "Ask about a home visit",
      desc: "Send your Vasant Kunj address and preferred time on WhatsApp to check whether therapists can come.",
    },
  ],

  guide: {
    eyebrow: "Couples' guide",
    title: "Spa near Vasant Kunj for couples: a short planning guide",
    standfirst:
      "Comparing any spa in Vasant Kunj or nearby for a couple session? These checks matter more for two guests than for one.",
    sections: [
      {
        heading: "What a couple session costs",
        paras: [
          `${PRICE_SUMMARY} A couple session is priced for two guests and confirmed on WhatsApp before you book. The [price list](/#pricing) shows single-guest rates.`,
        ],
      },
      {
        heading: "What is the best spa in Vasant Kunj for couples?",
        paras: [
          "One with a genuine double room, not two cubicles. Ask whether both sessions run in one closed room, whether each of you can choose a different treatment, and whether the price covers both guests. Check Google reviews rather than a spa's own testimonials.",
        ],
      },
      {
        heading: "What to send when you book",
        paras: [
          "The date and time, the session length, each guest's treatment and pressure, and the occasion. Closer to Dwarka? See our [spa in Dwarka](/spa-in-dwarka/) page; for a first visit on your own, the [spa in Lajpat Nagar](/spa-in-lajpat-nagar/) page explains what to expect.",
        ],
      },
    ],
    takeaways: [
      "Looking for a spa in Vasant Kunj for two? Ours is in Aerocity, open 24 hours.",
      "A couple session is one private double room with two therapists.",
      "Each guest chooses their own technique and pressure.",
      "Home visits to Vasant Kunj are checked case by case on WhatsApp.",
    ],
  },

  faqs: [
    {
      q: "Is there a spa in Vasant Kunj run by The Russian Spa Center?",
      a: "No. Our only day spa is in Aerocity, New Delhi, open 24 hours. Guests from Vasant Kunj visit us there, or send their address on WhatsApp to ask whether a home visit is possible.",
    },
    {
      q: "How much does a couple massage cost?",
      a: `The couple rate depends on the treatments and length you choose, and is confirmed on WhatsApp before you book. For reference, ${PRICE_SUMMARY.charAt(0).toLowerCase()}${PRICE_SUMMARY.slice(1)}`,
    },
    {
      q: "Can we each choose a different massage?",
      a: "Yes. Each guest picks their own technique and pressure, and the two sessions are timed to finish together in the same private room.",
    },
    {
      q: "Do you offer home couple massage in Vasant Kunj?",
      a: "It depends on your location and therapist availability. Send your Vasant Kunj address, preferred time and treatments on WhatsApp, and we will confirm whether therapists can come, and the rate, before you book.",
    },
    {
      q: "How far is the spa from Vasant Kunj?",
      a: `The spa is at ${ADDRESS_ONE_LINE}. Travel time depends on your route and the traffic, so check live directions on Google Maps before you set out.`,
    },
    {
      q: "How do we book a couple session?",
      a: `Send a WhatsApp message or call ${PHONE_DISPLAY} with the date, time, length and each guest's treatment. We confirm availability and the price before your booking is final.`,
    },
    {
      q: "What is included in a session?",
      a: "A short consultation, a private room, fresh linen and towels, quality oils and a shower. Each guest can change the pressure at any time.",
    },
  ],

  // TODO(confirm): approximate centre of Vasant Kunj, used only for `areaServed` in JSON-LD.
  geo: { lat: 28.5245, lng: 77.1555 },
  areaServedName: "Vasant Kunj, New Delhi",
  containedIn: "New Delhi",
};
