import type { LocationContent } from "../lib/location";
import { PRICE_SUMMARY } from "../lib/services";
import { ADDRESS, ADDRESS_ONE_LINE, PHONE_DISPLAY, STATS } from "../lib/site";

/** "Block-Asset No. 6": the short form of the street address, read from site.ts. */
const ASSET = ADDRESS.street.split(",")[0];
const stat = (label: string) => STATS.find((s) => s.label === label)!;

/**
 * Karol Bagh, Delhi. Primary keyword: "spa in karol bagh".
 * The premises is in Aerocity, not Karol Bagh: the copy never claims a local
 * branch, a travel time, a metro route or a landmark (none were verified).
 * Angle: long working days and late finishes — a 24-hour spa with no night
 * surcharge, and massage for bodies that stand, sit or drive all day.
 *
 * TODO(confirm): whether home spa visits cover Karol Bagh.
 * TODO(confirm): travel time from Karol Bagh. app/spa-in-delhi/data.ts already
 *   shows "Karol Bagh / Rajendra Place 30–35 min"; it was not verified for this
 *   page, so `nearby.rows` stays empty.
 */
export const KAROL_BAGH: LocationContent = {
  path: "/spa-in-karol-bagh/",
  areaName: "Karol Bagh",
  breadcrumb: "Spa in Karol Bagh",

  seo: {
    title: "Spa in Karol Bagh | 24-Hour Body Massage, No Night Charge",
    description:
      "Spa in Karol Bagh? Our Aerocity spa is open 24 hours for a body massage after a long working day, with no night surcharge. WhatsApp us to book a slot.",
    ogTitle: "Spa in Karol Bagh — Massage After a Long Working Day, Open 24 Hours",
    ogDescription:
      "Deep tissue, Russian, full body and head-and-shoulder massage for Karol Bagh guests at our 24-hour Aerocity day spa, at the same rate at any hour.",
    keywords: [
      "spa in karol bagh",
      "body massage in karol bagh",
      "russian massage in karol bagh",
      "massage centre in karol bagh",
      "spa near karol bagh",
      "best spa in karol bagh",
    ],
  },

  hero: {
    eyebrow: "For guests from Karol Bagh · Open 24×7",
    h1Lead: "",
    h1Highlight: "Spa in Karol Bagh",
    h1Tail: ": Massage After a Long Working Day",
    lead: [
      "Need a spa in Karol Bagh that is still open when your working day ends? The Russian Spa Center is a 24-hour day spa in Aerocity, New Delhi, where certified therapists give deep tissue, Russian and full body massage in private rooms, at the same rate at any hour.",
      "Message us on WhatsApp with the time you finish, and we will hold a slot.",
    ],
    image: "choose-tired-legs",
    imageAlt:
      "Therapist massaging a guest's foot resting on a rolled towel, with soft evening lights behind, for guests from Karol Bagh",
    facts: [
      { value: "24×7", label: "Open every day" },
      { value: "₹0", label: "Night surcharge" },
      { value: stat("Massages & treatments").value, label: "Massages & treatments" },
      { value: "Private", label: "Room for every session" },
    ],
  },

  quickAnswer: {
    q: "Where can guests from Karol Bagh get a massage late at night?",
    a: `The Russian Spa Center is a day spa at ${ASSET}, Aerocity, New Delhi, open 24 hours with no night surcharge. Guests from Karol Bagh can book deep tissue, Russian or full body massage in a private room at any hour. Home visits depend on location: WhatsApp your address to check.`,
  },

  intro: {
    eyebrow: "For Karol Bagh's long days",
    title: "Spa in Karol Bagh searches, after hours: what we offer",
    paras: [
      "Many people who work in or around Karol Bagh finish late, after the hours most spas keep. By then the choice is often a rushed session or none at all. We are open through the night, so a 10 pm or 2 am booking is as normal for us as one at noon.",
      `We are not in Karol Bagh. Our day spa is at ${ASSET}, Aerocity, and every in-spa session on this page takes place there, in a closed room with fresh linen and a shower. The [spa in Aerocity](/spa-in-aerocity/) page shows the rooms.`,
      "Prefer not to travel after work? Home visits depend on location and therapist availability, so WhatsApp your Karol Bagh address and we will tell you honestly whether one is possible.",
    ],
  },

  highlightsTitle: "Why Karol Bagh guests book with us",
  highlights: [
    {
      icon: "clock",
      title: "Open all night",
      desc: "Book for whenever your day ends, including Sundays and public holidays.",
    },
    {
      icon: "wallet",
      title: "No night surcharge",
      desc: "A 3 am session costs the same as one in the afternoon.",
    },
    {
      icon: "badge",
      title: "Firm-pressure specialists",
      desc: "Certified therapists trained in deep tissue and Russian technique.",
    },
    {
      icon: "lock",
      title: "Private and discreet",
      desc: "A closed room, fresh linen and a shower for every guest.",
    },
  ],

  bodyMassage: {
    eyebrow: "For tired bodies",
    title: "Body massage in Karol Bagh for standing, sitting and driving all day",
    paras: [
      "A long working day loads the body in predictable ways. Hours on your feet tire the calves, feet and lower back. Hours at a counter or desk stiffen the neck and shoulders. Hours behind the wheel do both. The right massage depends on which of these describes your day.",
      "Tell us what hurts rather than picking a name from the menu. A therapist will suggest a technique and a pressure, and you can change either during the session.",
    ],
    points: [
      { title: "On your feet all day", text: "Full body massage with extra time on the legs and feet." },
      { title: "At a desk or counter", text: "Deep tissue or head, neck and shoulder work for the upper back." },
      { title: "Driving a lot", text: "Russian massage to warm the lower back and hips." },
      { title: "Short on time", text: "A 30- or 45-minute head, neck and shoulder session." },
    ],
  },

  treatmentsTitle: "Massages Karol Bagh guests book after work",
  treatmentsIntro:
    "Every treatment below is available at our Aerocity spa at any hour, at the same rate day or night.",
  treatments: [
    { id: "deep-tissue", note: "Slow, firm pressure into the knots a long working week leaves in the neck and lower back." },
    { id: "russian", note: "Brisk kneading and friction that warm stiff muscles; a good choice after hours of driving." },
    { id: "full-body", note: "Scalp to feet in warm oil, with extra time on tired legs if you ask for it." },
    { id: "head-shoulder", note: "Thirty to forty-five minutes on the neck and shoulders, for a short gap in a long day." },
    { id: "thai", note: "No oil and fully clothed, with stretches that undo hours of standing or sitting." },
    { id: "aromatherapy", note: "Slower and lighter, for nights when sleep matters more than knots." },
    { id: "hot-stone", note: "Heated stones soften tight muscle so it releases with less pressure." },
    { id: "hotel-home", note: "Home visits depend on location and timing. WhatsApp your Karol Bagh address to check first." },
  ],

  russianSpa: {
    eyebrow: "Russian massage",
    title: "Russian massage in Karol Bagh searches: why it suits long days",
    paras: [
      "Russian massage follows a classical sequence of stroking, kneading, friction, percussion and vibration, aimed at warming muscle and lifting circulation. Because it is brisk rather than sleepy, guests who have stood or driven all day often find it leaves them looser without making them drowsy for the journey home.",
      "Ask for the Russian technique by name when you book, and say how firm you like it. For more on how a session runs, see our page on the [Russian spa in Mahipalpur](/), next to Aerocity.",
    ],
    image: "card-late-night-massage",
    imageAlt: "Therapist pressing both hands into the upper back of a guest lying face-down on a grey-draped massage table, for guests from Karol Bagh",
  },

  nearby: {
    title: "Getting from Karol Bagh to the spa",
    intro: `Our address is ${ADDRESS_ONE_LINE}. Travel time from Karol Bagh depends on your route and the hour, so check live directions before you leave.`,
    // TODO(confirm): travel time from Karol Bagh. Left empty on purpose: nothing was verified for this page.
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
      title: "Travel after the rush",
      desc: "We are open all night, so you can book for after the evening traffic has eased.",
    },
    {
      icon: "home",
      title: "Ask about a home visit",
      desc: "Send your Karol Bagh address and preferred time on WhatsApp to check whether a therapist can come.",
    },
  ],

  guide: {
    eyebrow: "After-hours guide",
    title: "Choosing a massage centre in Karol Bagh for late sessions",
    standfirst:
      "Whether you choose a spa in Karol Bagh or travel to one, a late booking leaves less room for surprises. These checks help you pick well.",
    sections: [
      {
        heading: "What a late session should cost",
        paras: [
          `${PRICE_SUMMARY} There is no night surcharge, so the [price list](/#pricing) applies at every hour. Ask for the price to be confirmed in writing on WhatsApp before you set off.`,
        ],
      },
      {
        heading: "What is the best spa in Karol Bagh for a late session?",
        paras: [
          "One that answers the phone at the hour you want to book, gives a street address and publishes its prices. Read Google reviews rather than testimonials on a spa's own site, and walk away from anyone who adds extras you did not ask for.",
        ],
      },
      {
        heading: "Planning the evening",
        paras: [
          "Eat lightly an hour or two before, drink water afterwards, and leave time to shower before heading home. Our [spa in Delhi](/spa-in-delhi/) guide covers choosing a spa across the city, and the [spa in Rajouri Garden](/spa-in-rajouri-garden/) page explains aftercare for firm massage.",
        ],
      },
    ],
    takeaways: [
      "Looking for a spa in Karol Bagh that opens late? Ours is in Aerocity, open 24 hours.",
      "There is no night surcharge: the rate is the same at any hour.",
      "Describe what hurts and let the therapist suggest the technique.",
      "Home visits to Karol Bagh are checked case by case on WhatsApp.",
    ],
  },

  faqs: [
    {
      q: "Is there a spa in Karol Bagh run by The Russian Spa Center?",
      a: "No. Our only day spa is in Aerocity, New Delhi, open 24 hours. Guests from Karol Bagh visit us there, or send their address on WhatsApp to ask whether a home visit is possible.",
    },
    {
      q: "Can I book a massage at midnight or later?",
      a: "Yes. The spa is open 24 hours, 7 days a week, including public holidays. Message us with the time you want and we will confirm availability.",
    },
    {
      q: "Is there a surcharge for late-night sessions?",
      a: `No. ${PRICE_SUMMARY} The same rates apply at every hour.`,
    },
    {
      q: "Do you offer home massage in Karol Bagh?",
      a: "It depends on your location and therapist availability. Send your Karol Bagh address, preferred time and treatment on WhatsApp, and we will confirm whether a therapist can come, and the rate, before you book.",
    },
    {
      q: "How far is the spa from Karol Bagh?",
      a: `The spa is at ${ADDRESS_ONE_LINE}. Travel time depends on your route and the hour, so check live directions on Google Maps before you set out.`,
    },
    {
      q: "How do I book from Karol Bagh?",
      a: `Send a WhatsApp message or call ${PHONE_DISPLAY} with the treatment, date, time and session length. We confirm availability and the price before your booking is final.`,
    },
    {
      q: "What is included in a session?",
      a: "A short consultation, a private room, fresh linen and towels, quality oils and a shower. You can change the pressure at any time.",
    },
  ],

  // TODO(confirm): approximate centre of Karol Bagh, used only for `areaServed` in JSON-LD.
  geo: { lat: 28.6514, lng: 77.1907 },
  areaServedName: "Karol Bagh, New Delhi",
  containedIn: "New Delhi",
};
