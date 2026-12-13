import type { LocationContent } from "../lib/location";
import { PRICE_SUMMARY } from "../lib/services";
import { ADDRESS, ADDRESS_ONE_LINE, PHONE_DISPLAY } from "../lib/site";

/** "Block-Asset No. 6": the short form of the street address, read from site.ts. */
const ASSET = ADDRESS.street.split(",")[0];

/**
 * Saket (South Delhi). Primary keyword: "spa in saket". The premises is in
 * Aerocity, not Saket, so the copy says so plainly and never claims a Saket
 * address, travel time or landmark. Angle: a first-visit guide (what happens
 * in the room), couple massage, gentle sessions for older guests and
 * pre-event treatments.
 *
 * The Delhi page's travel table has a "Saket & Hauz Khas" row, but that time
 * is itself marked TODO(confirm) there, so it is deliberately not reused here.
 *
 * TODO(confirm): whether home spa visits cover Saket.
 * TODO(confirm): whether any of the "24+ outlets" in site.ts STATS is in or near Saket.
 * TODO(confirm): travel time from Saket; until then `nearby.rows` stays empty.
 */
export const SAKET: LocationContent = {
  path: "/spa-in-saket/",
  areaName: "Saket",
  breadcrumb: "Spa in Saket",

  seo: {
    title: "Spa in Saket | Body Massage & Couple Spa, Open 24 Hours",
    description:
      "Spa in Saket guide: book a body massage or couple massage in a private room at our 24-hour Delhi spa, with certified therapists. WhatsApp us to book.",
    ogTitle: "Spa in Saket — Private Massage Rooms in Delhi, Open 24 Hours",
    ogDescription:
      "Full body, Swedish, aromatherapy, Russian and couple massage for guests from Saket: private rooms, certified therapists and published prices.",
    keywords: [
      "spa in saket",
      "russian spa in saket",
      "body massage in saket",
      "full body massage in saket",
      "best spa in saket",
      "massage center in saket",
    ],
  },

  hero: {
    eyebrow: "For guests from Saket & South Delhi · Open 24×7",
    h1Lead: "",
    h1Highlight: "Spa in Saket",
    h1Tail: " Guide: Private Massage Rooms, Open 24 Hours",
    lead: [
      "Planning your first visit to a spa in Saket, or simply looking for a calmer one? The Russian Spa Center is a professional day spa in Aerocity, New Delhi, open 24 hours, with certified Russian and Indian therapists and a private room for every session.",
      "Come for a couple massage or a quiet hour alone, or WhatsApp your Saket address to ask about a home visit.",
    ],
    image: "spa-lounge-friends",
    imageAlt: "Two guests in white robes and towel wraps relaxing on a bed with a light meal, a spa day out for friends from Saket",
    facts: [
      { value: "24×7", label: "Open every day" },
      { value: "2", label: "Therapists for a couple session" },
      { value: "Private", label: "Room for every session" },
      { value: "₹0", label: "Night surcharge" },
    ],
  },

  quickAnswer: {
    q: "Where can people in Saket book a professional massage in a private room?",
    a: `The Russian Spa Center is a day spa at ${ASSET}, Aerocity, New Delhi, open 24 hours a day. Guests from Saket can book full body, Swedish, aromatherapy, Russian, deep tissue or couple massage in a private room, at prices published online before they book.`,
  },

  intro: {
    eyebrow: "For Saket and South Delhi",
    title: "Spa in Saket: what to know before you book",
    paras: [
      "If you have been looking for a spa in Saket, you have probably noticed how different the options are. Some list their prices and a street address; many do not, and few explain what actually happens once you are in the room.",
      `Our day spa is at ${ASSET}, Aerocity, and that is where every in-spa session on this page happens. Each guest gets a closed treatment room, fresh linen and towels, a shower and a therapist who asks about pressure and health before starting. Being open 24 hours makes it easy to book a weekday evening or an early weekend slot. The [spa in Aerocity](/spa-in-aerocity/) page shows the rooms.`,
      "If you would rather not travel, home visits are possible in some areas. Send your Saket address and a preferred time on WhatsApp and we will confirm whether a therapist can come.",
    ],
  },

  highlightsTitle: "Why Saket guests book with us",
  highlights: [
    {
      icon: "couple",
      title: "Couple massage",
      desc: "A private double room with two therapists working side by side.",
    },
    {
      icon: "users",
      title: "Gentle options for every age",
      desc: "Light-pressure Swedish and aromatherapy for parents and first-timers.",
    },
    {
      icon: "lock",
      title: "A private room every time",
      desc: "Closed rooms, fresh linen and a shower for every guest.",
    },
    {
      icon: "clock",
      title: "Open 24 hours",
      desc: "Weekday evenings and early weekends, with no night surcharge.",
    },
  ],

  bodyMassage: {
    eyebrow: "First-time guide",
    title: "Body massage in Saket: what happens at your first session",
    paras: [
      "If you have never booked a professional body massage in Saket or anywhere else, the unknowns can be off-putting. What do you wear? Who is in the room? What if it hurts? Here is exactly how a session at our spa runs, from arrival to leaving.",
      "You are shown to a private room and asked a few questions about pressure, injuries and the areas you want worked on. The therapist steps out while you change and settle under fresh linen, and only the area being massaged is uncovered. You can ask for lighter or firmer pressure, or stop, at any point. Afterwards there is time to shower and have some water before you head home.",
    ],
    points: [
      { title: "Prefer to stay clothed?", text: "Thai massage is done fully clothed, with no oil." },
      { title: "Who is in the room", text: "Only your therapist, and only once you are covered and ready." },
      { title: "If the pressure is wrong", text: "Say so at any time and the therapist adjusts straight away." },
      { title: "How long to book", text: "60 minutes for a first visit; 90 once you know what you like." },
    ],
  },

  treatmentsTitle: "Full body massage, couple massage and more for Saket guests",
  treatmentsIntro:
    "Every treatment here is available at our Aerocity spa around the clock. Ask on WhatsApp before planning around a home visit in Saket.",
  treatments: [
    { id: "full-body", note: "The natural first booking: warm oil from scalp to feet, at whatever pressure feels right." },
    { id: "swedish", note: "Light, flowing strokes, and the gentlest place to start if you are nervous about massage." },
    { id: "aromatherapy", note: "Essential oils blended for calm or energy, chosen with you before the session starts." },
    { id: "couple", note: "Two therapists and a private double room for anniversaries, birthdays or a day out with a friend." },
    { id: "russian", note: "Firm and invigorating. Ask for it by name if you are looking for a Russian spa in Saket." },
    { id: "deep-tissue", note: "Slow, firm pressure for long-standing knots in the neck, shoulders and lower back." },
    { id: "body-scrub", note: "Exfoliation and a light moisturising massage, popular in the days before a wedding or big event." },
    { id: "hotel-home", note: "Home visits in Saket are confirmed address by address on WhatsApp." },
  ],

  russianSpa: {
    eyebrow: "Russian massage",
    title: "Looking for a Russian spa in Saket? Here is what to expect",
    paras: [
      "Russian massage is more structured than most people expect. It moves through a fixed order of techniques, from stroking and kneading to friction, light percussion and vibration, to warm the muscles and get circulation going. It feels firmer and livelier than Swedish massage.",
      "Say you want the Russian technique when you book, and mention how firm you like it. For more detail, see our [Russian spa in Mahipalpur](/) guide; for a wider look at choosing a spa across the city, read our page on the [spa in Delhi](/spa-in-delhi/).",
    ],
    image: "banner-late-night-spa",
    imageAlt: "Guest resting on a massage table under white linen beside a lit candle and pink flowers, for spa guests from Saket",
  },

  nearby: {
    title: "Getting from Saket to the spa",
    intro: `Our address is ${ADDRESS_ONE_LINE}. How long the trip takes from Saket depends on your route and the time of day, so check live directions before you set off.`,
    // TODO(confirm): travel time from Saket. Left empty on purpose: none was verified.
    rows: [],
  },

  gettingHere: [
    {
      icon: "route",
      title: "Live directions",
      desc: "Use “Get directions” on the map at the end of this page for the current route from your street.",
    },
    {
      icon: "calendar",
      title: "Book ahead for weekends",
      desc: "Weekend evenings and couple rooms are in demand, so message a few hours ahead.",
    },
    {
      icon: "home",
      title: "Ask about a home visit",
      desc: "Send your Saket address and time on WhatsApp to check whether a therapist can come.",
    },
  ],

  guide: {
    eyebrow: "Saket booking guide",
    title: "Is this the best spa in Saket for you? Questions worth asking",
    standfirst:
      "Every guest wants something slightly different from a spa. These questions help you choose.",
    sections: [
      {
        heading: "Booking for a couple or two friends",
        paras: [
          "Ask whether the spa has a true double room or will put you in separate rooms, whether each person can choose a different massage and pressure, and how far ahead to book. At our spa, couple sessions take place in a private double room with two therapists, and each guest picks their own treatment. A few hours' notice is usually enough on weekdays.",
        ],
      },
      {
        heading: "Choosing a massage center in Saket for an older guest",
        paras: [
          "Look for therapists who ask about health before they begin, and for light-pressure options rather than one standard routine. We suggest Swedish or aromatherapy for older guests, and we adapt the session to any condition you tell us about when you book. If in doubt, check with their doctor first.",
        ],
      },
      {
        heading: "Before a wedding or a big event",
        paras: [
          "A body scrub followed by a light massage leaves skin soft and even. Book it a few days before the event rather than the same morning, and avoid firm deep tissue work in the final days if you are not used to it. Every treatment and its rate is on our [price list](/#pricing).",
        ],
      },
    ],
    takeaways: [
      "Our day spa is in Aerocity, New Delhi, open 24 hours with a private room for every guest.",
      "Couple sessions use a private double room with two therapists.",
      "For older guests, ask for light pressure and share health details when booking.",
      "Book a body scrub a few days before a big event, not the same morning.",
    ],
  },

  faqs: [
    {
      q: "Is there a spa in Saket open 24 hours?",
      a: "The Russian Spa Center's day spa, in Aerocity, New Delhi, is open 24 hours a day, every day, including Sundays and public holidays. Guests from Saket can book at any hour at the same rate, with no night surcharge.",
    },
    {
      q: "What is the price of a full body massage in Saket?",
      a: `At our Aerocity spa, ${PRICE_SUMMARY.charAt(0).toLowerCase()}${PRICE_SUMMARY.slice(1)} If a home visit in Saket is possible, its rate is confirmed on WhatsApp before you book.`,
    },
    {
      q: "Do you offer couple massage for guests from Saket?",
      a: "Yes. Couple massage takes place at our Aerocity spa in a private double room, with two therapists working side by side. Each guest chooses their own massage and pressure. Booking a few hours ahead is recommended.",
    },
    {
      q: "Do you offer home spa visits in Saket?",
      a: "Home visits depend on the address and on therapist availability. Send your Saket address, the treatment and a preferred time on WhatsApp, and we will confirm whether a therapist can come, and the rate, before you book.",
    },
    {
      q: "How do I get to the spa from Saket?",
      a: `The spa is at ${ADDRESS_ONE_LINE}. Journey time from Saket depends on your route and the traffic, so check live directions on Google Maps before you leave, or call ${PHONE_DISPLAY} for help.`,
    },
    {
      q: "Is a first massage uncomfortable?",
      a: "It should not be. You stay covered with fresh linen, only the area being massaged is uncovered, and you can ask for lighter pressure or stop at any time. Swedish or aromatherapy at light pressure is a gentle first choice.",
    },
    {
      q: "Which payment methods do you accept?",
      a: "Cash, UPI, and debit or credit cards. The price is confirmed before your session starts.",
    },
  ],

  // TODO(confirm): approximate centre of Saket, used only for `areaServed` in JSON-LD.
  geo: { lat: 28.5245, lng: 77.2066 },
  areaServedName: "Saket, New Delhi",
  containedIn: "New Delhi",
};
