import type { LocationContent } from "../lib/location";
import { PRICE_SUMMARY } from "../lib/services";
import { ADDRESS, ADDRESS_ONE_LINE, PHONE_DISPLAY, STATS } from "../lib/site";

/** "Block-Asset No. 6": the short form of the street address, read from site.ts. */
const ASSET = ADDRESS.street.split(",")[0];
const stat = (label: string) => STATS.find((s) => s.label === label)!;

/**
 * Rajouri Garden, Delhi. Primary keyword: "spa in rajouri garden".
 * The premises is in Aerocity, not Rajouri Garden: the copy never claims a
 * local branch, a travel time, a metro route or a landmark (none were verified).
 * Angle: recovery — Russian and deep tissue massage for active bodies, how
 * often to book, and aftercare. No medical claims.
 *
 * TODO(confirm): whether home spa visits cover Rajouri Garden.
 * TODO(confirm): travel time from Rajouri Garden; until then `nearby.rows` stays empty.
 */
export const RAJOURI_GARDEN: LocationContent = {
  path: "/spa-in-rajouri-garden/",
  areaName: "Rajouri Garden",
  breadcrumb: "Spa in Rajouri Garden",

  seo: {
    title: "Spa in Rajouri Garden | Russian & Recovery Massage, 24x7",
    description:
      "Spa in Rajouri Garden? Book a Russian or full body massage for sore, tight muscles at our 24-hour Aerocity spa, with private rooms. WhatsApp us to book.",
    ogTitle: "Spa in Rajouri Garden — Russian and Recovery Massage, Open 24 Hours",
    ogDescription:
      "Russian, deep tissue, full body and Thai massage for Rajouri Garden guests at our 24-hour Aerocity day spa: certified therapists, published prices.",
    keywords: [
      "spa in rajouri garden",
      "russian spa in rajouri garden",
      "body massage in rajouri garden",
      "full body massage in rajouri garden",
      "massage centre in rajouri garden",
      "best spa in rajouri garden",
    ],
  },

  hero: {
    eyebrow: "For guests from Rajouri Garden · Open 24×7",
    h1Lead: "",
    h1Highlight: "Spa in Rajouri Garden",
    h1Tail: ": Russian Massage for Tight, Tired Muscles",
    lead: [
      "Looking for a spa in Rajouri Garden that takes sore muscles seriously? The Russian Spa Center is a 24-hour day spa in Aerocity, New Delhi, where certified therapists give Russian, deep tissue, full body and Thai massage in private rooms, at the pressure you ask for.",
      "Tell us what feels tight on WhatsApp, and we will suggest a technique before you book.",
    ],
    image: "hot-stones-candles",
    imageAlt:
      "Spa still life of stacked massage stones, lit candles, pink flowers and a rolled towel on a bamboo mat, for guests from Rajouri Garden",
    facts: [
      { value: "24×7", label: "Open every day" },
      { value: stat("Massages & treatments").value, label: "Massages & treatments" },
      { value: stat("Years of experience").value, label: "Years of experience" },
      { value: "Private", label: "Room for every session" },
    ],
  },

  quickAnswer: {
    q: "Where can guests from Rajouri Garden book a Russian massage?",
    a: `The Russian Spa Center is a day spa at ${ASSET}, Aerocity, New Delhi, open 24 hours. Guests from Rajouri Garden can book Russian, deep tissue, full body or Thai massage in a private room, at the pressure they choose. Home visits depend on location: WhatsApp your address to check.`,
  },

  intro: {
    eyebrow: "For Rajouri Garden residents",
    title: "Spa in Rajouri Garden searches for sore muscles: what we offer",
    paras: [
      "Gym sessions, weekend cricket, long walks or simply long days all leave the same result: muscles that feel tight and heavy. A good massage helps them loosen, and the right technique matters more than the length of the session.",
      `We are not in Rajouri Garden. Our day spa is at ${ASSET}, Aerocity, and every in-spa session here takes place there, in a closed room with fresh linen and a shower. The [spa in Aerocity](/spa-in-aerocity/) page shows the rooms.`,
      "Would you rather stay home? Home visits depend on location and therapist availability, so WhatsApp your Rajouri Garden address and we will tell you honestly whether one is possible.",
    ],
  },

  highlightsTitle: "Why Rajouri Garden guests book with us",
  highlights: [
    {
      icon: "badge",
      title: "Trained in firm technique",
      desc: "Certified therapists experienced in Russian and deep tissue work.",
    },
    {
      icon: "clock",
      title: "Book around training",
      desc: "Open 24 hours, so a session can follow an evening workout or a match.",
    },
    {
      icon: "wallet",
      title: "Published prices",
      desc: "The rate card is online and the same at every hour.",
    },
    {
      icon: "lock",
      title: "Private rooms only",
      desc: "A closed room, fresh linen and a shower for every guest.",
    },
  ],

  bodyMassage: {
    eyebrow: "Choosing a technique",
    title: "Body massage in Rajouri Garden for active and tired bodies",
    paras: [
      "Not every sore muscle wants the same massage. Russian massage warms and loosens large muscle groups such as the back, thighs and calves. Deep tissue goes slower and firmer into specific knots. Thai massage stretches you out without oil. If you simply feel worn out, a full body session at medium pressure is often enough.",
      "Massage is not a treatment for injury. If something is swollen, sharp or recently injured, see a doctor first, and tell your therapist about it either way.",
    ],
    points: [
      { title: "After training", text: "Russian or full body massage at medium to firm pressure." },
      { title: "Stubborn knots", text: "Deep tissue, focused on the neck, shoulders or lower back." },
      { title: "Stiff and inflexible", text: "Thai massage, fully clothed, with assisted stretches." },
      { title: "Generally run down", text: "Full body or aromatherapy, slower and lighter." },
    ],
  },

  treatmentsTitle: "Full body massage in Rajouri Garden searches: what to book",
  treatmentsIntro:
    "Every treatment below is available at our Aerocity spa at any hour. Not sure which one? Describe what feels tight.",
  treatments: [
    { id: "russian", note: "Brisk kneading, friction and percussion that warm large muscle groups after training or a long day." },
    { id: "deep-tissue", note: "Slow, firm pressure into specific knots. Expect mild soreness for a day afterwards." },
    { id: "full-body", note: "Scalp to feet in warm oil, at a pressure you set; the all-round choice when everything aches a little." },
    { id: "thai", note: "No oil and fully clothed. Assisted stretches for hips, hamstrings and back that feel stiff." },
    { id: "swedish", note: "Lighter and slower, for rest days when you want to relax rather than be worked hard." },
    { id: "head-shoulder", note: "A short session on the neck and shoulders, where screen time and stress collect." },
    { id: "steam", note: "Steam before a massage warms the muscles. Ask which facilities are available with your booking." },
    { id: "hotel-home", note: "Home visits depend on location and timing. WhatsApp your Rajouri Garden address to check first." },
  ],

  russianSpa: {
    eyebrow: "Russian massage",
    title: "Russian spa in Rajouri Garden searches: how the technique works",
    paras: [
      "Russian massage follows a classical sequence: stroking to warm the skin, kneading to work the muscle, friction across tight areas, light percussion, and vibration to finish. The aim is warmth and circulation, so it feels brisk and leaves most guests alert rather than sleepy.",
      "Pressure is medium to firm, and you can ask for more or less at any time. For more on how a session runs, see our page on the [Russian spa in Mahipalpur](/), next to Aerocity.",
    ],
    image: "hot-stone-back-massage",
    imageAlt:
      "Therapist massaging the shoulders of a guest resting on a rolled towel, beside stacked massage stones and a lit candle, for guests from Rajouri Garden",
  },

  nearby: {
    title: "Getting from Rajouri Garden to the spa",
    intro: `Our address is ${ADDRESS_ONE_LINE}. Travel time from Rajouri Garden depends on your route and the time of day, so check live directions before you leave.`,
    // TODO(confirm): travel time from Rajouri Garden. Left empty on purpose: nothing was verified.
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
      title: "Book after training",
      desc: "We are open all night, so you can come straight from an evening workout.",
    },
    {
      icon: "home",
      title: "Ask about a home visit",
      desc: "Send your Rajouri Garden address and preferred time on WhatsApp to check whether a therapist can come.",
    },
  ],

  guide: {
    eyebrow: "Recovery guide",
    title: "Choosing a massage centre in Rajouri Garden for recovery",
    standfirst:
      "Before booking any spa in Rajouri Garden or elsewhere for sore muscles, it helps to know how often to go and how to look after yourself afterwards.",
    sections: [
      {
        heading: "How often to book",
        paras: [
          `Most active guests find once every two to four weeks enough, with an extra session after a hard event. ${PRICE_SUMMARY} The full [price list](/#pricing) shows every rate.`,
        ],
      },
      {
        heading: "What is the best spa in Rajouri Garden for sore muscles?",
        paras: [
          "One whose therapists ask about your training and any injuries before starting, and adjust pressure when you ask. Check for a street address, published prices and Google reviews rather than testimonials on a spa's own site.",
        ],
      },
      {
        heading: "Aftercare",
        paras: [
          "Drink water, keep the next few hours easy, and skip heavy training for a day after deep tissue work. Mild soreness is normal; sharp pain is not. Related pages: [spa in Karol Bagh](/spa-in-karol-bagh/) for late sessions after work, and [spa in Dwarka](/spa-in-dwarka/) for home spa questions.",
        ],
      },
    ],
    takeaways: [
      "Looking for a spa in Rajouri Garden? Ours is in Aerocity, open 24 hours.",
      "Russian massage warms large muscles; deep tissue targets knots.",
      "Massage is not a treatment for injury: see a doctor first.",
      "Home visits to Rajouri Garden are checked case by case on WhatsApp.",
    ],
  },

  faqs: [
    {
      q: "Is there a spa in Rajouri Garden run by The Russian Spa Center?",
      a: "No. Our only day spa is in Aerocity, New Delhi, open 24 hours. Guests from Rajouri Garden visit us there, or send their address on WhatsApp to ask whether a home visit is possible.",
    },
    {
      q: "What is the price of a full body massage?",
      a: `${PRICE_SUMMARY} The same rates apply at every hour, with no night surcharge.`,
    },
    {
      q: "Which massage is best after the gym?",
      a: "Russian or full body massage at medium to firm pressure suits most guests after training. For specific knots, choose deep tissue; for stiffness, Thai massage stretches you without oil.",
    },
    {
      q: "Do you offer home massage in Rajouri Garden?",
      a: "It depends on your location and therapist availability. Send your Rajouri Garden address, preferred time and treatment on WhatsApp, and we will confirm whether a therapist can come, and the rate, before you book.",
    },
    {
      q: "How far is the spa from Rajouri Garden?",
      a: `The spa is at ${ADDRESS_ONE_LINE}. Travel time depends on your route and the traffic, so check live directions on Google Maps before you set out.`,
    },
    {
      q: "How do I book from Rajouri Garden?",
      a: `Send a WhatsApp message or call ${PHONE_DISPLAY} with the treatment, date, time and session length. We confirm availability and the price before your booking is final.`,
    },
    {
      q: "What is included in a session?",
      a: "A short consultation, a private room, fresh linen and towels, quality oils and a shower. You can change the pressure at any time.",
    },
  ],

  // TODO(confirm): approximate centre of Rajouri Garden, used only for `areaServed` in JSON-LD.
  geo: { lat: 28.6415, lng: 77.1209 },
  areaServedName: "Rajouri Garden, New Delhi",
  containedIn: "New Delhi",
};
