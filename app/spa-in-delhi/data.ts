import type { LocationContent } from "../lib/location";
import { PRICE_SUMMARY } from "../lib/services";
import { STATS } from "../lib/site";

/**
 * Delhi: the city-wide page. Angle: how to choose a spa in Delhi and what a
 * body massage should cost and include — the intent behind the old blog
 * posts "body-massage-price-in-delhi" and "full-body-massage-in-delhi",
 * which are 301-redirected here, along with the old
 * /russian-spa-in-delhi-spa-in-aerocity-delhi/ page.
 *
 * Primary keyword: "spa in delhi".
 *
 * TODO(confirm) before publishing — not in app/lib/site.ts:
 * - "~18 min" / "under twenty minutes" from New Delhi station by Airport Express
 * - every row of `nearby`
 * - home visits "in many parts of Delhi"
 */
const stat = (label: string) => STATS.find((s) => s.label === label)!;
const YEARS = stat("Years of experience");
const TREATMENTS = stat("Massages & treatments");

export const DELHI: LocationContent = {
  path: "/spa-in-delhi/",
  areaName: "Delhi",
  breadcrumb: "Spa in Delhi",

  seo: {
    title: "Spa in Delhi | Full Body Massage Price & 24x7 Russian Spa",
    description:
      "Spa in Delhi near IGI Airport: full body massage in Delhi from a published price list, plus Russian and Thai massage in private rooms. Open 24x7, book now.",
    ogTitle: "Spa in Delhi — Russian Spa & Full Body Massage, Open 24 Hours",
    ogDescription:
      "A professional day spa for all of New Delhi, in Aerocity: private rooms, certified therapists, a published price list and doors open all night.",
    keywords: [
      "spa in delhi",
      "best spa in delhi",
      "full body massage in delhi",
      "body massage price in delhi",
      "russian spa in delhi",
      "24 hour spa in delhi",
    ],
  },

  hero: {
    eyebrow: "Aerocity, New Delhi · Open 24×7",
    h1Lead: "Spa in",
    h1Highlight: "Delhi",
    h1Tail: ": Full Body Massage & Russian Spa, Open 24×7",
    lead: [
      "Delhi has thousands of places offering a massage and far fewer worth returning to. Our spa in Delhi is in Aerocity, near IGI Airport: private rooms, certified Russian and Indian therapists, a published price list and doors that never close.",
    ],
    image: "spa-treatment-room-delhi",
    imageAlt: "Massage bed draped with a towel, frangipani flowers and a candle — a treatment room in Delhi",
    facts: [
      { value: "24×7", label: "Open all year" },
      { value: "~18 min", label: "From New Delhi station (metro)" }, // TODO(confirm)
      { value: TREATMENTS.value, label: TREATMENTS.label },
      { value: YEARS.value, label: YEARS.label },
    ],
  },

  quickAnswer: {
    q: "Which is the best spa in Delhi for a full body massage?",
    a: "Look for private rooms, certified therapists, a published price list and hours that suit you. The Russian Spa Center in Aerocity, near IGI Airport, offers all four: full body, Russian, Swedish, deep tissue, Thai and couple massage, 24 hours a day, plus hotel and home visits.",
  },

  intro: {
    eyebrow: "Spa in Delhi",
    title: "A professional day spa, open whenever you are free",
    paras: [
      "Finding time to relax in Delhi is hard. Work, traffic and family fill the day, and by the time you are free, the hour is late. We stay open around the clock, so a massage fits around your life rather than the other way round.",
      "Aerocity is better connected than it sounds. The Airport Express runs from New Delhi station to Aerocity in under twenty minutes; [Vasant Kunj](/spa-in-vasant-kunj/) and South Delhi are a short drive; and [Dwarka](/spa-in-dwarka/) is two metro stops away. If you know the area by its older name, we are right beside [Mahipalpur](/).",
    ],
  },

  highlightsTitle: "Why guests across Delhi choose us",
  highlights: [
    {
      icon: "clock",
      title: "Open 24 hours, every day",
      desc: "After a late shift, a wedding or a red-eye — any hour, with no night surcharge.",
    },
    {
      icon: "badge",
      title: "Certified, specialist therapists",
      desc: "Russian and Indian therapists trained in classical technique: Russian, Swedish, deep tissue, Thai and more.",
    },
    {
      icon: "wallet",
      title: "A published price list",
      desc: "No vague packages. You know the rate before you arrive and pay exactly that.",
    },
    {
      icon: "home",
      title: "Hotel & home visits",
      desc: "A therapist can come to your hotel or home with a table, linen and oils. WhatsApp your area to check.",
    },
  ],

  bodyMassage: {
    eyebrow: "Full body massage in Delhi",
    title: "Full body massage in Delhi: what to expect",
    paras: [
      "A full body massage covers back, shoulders, neck, arms, hands, legs, feet and scalp in one session, so the whole body gets attention rather than only the obvious knots. With warm oil and long strokes it eases everyday tension and usually helps you sleep the same night.",
      "Sixty minutes is enough for a thorough session; ninety leaves time for extra work on the back and legs; 120 minutes is a proper reset. You are covered with fresh linen throughout, and only the area being worked on is uncovered.",
    ],
    points: [
      { title: "Consultation first", text: "Pressure, problem areas and any medical conditions, discussed before you lie down." },
      { title: "Fully draped, fully private", text: "Fresh linen throughout, and a closed room." },
      { title: "Your pressure, your pace", text: "Ask for firmer or lighter at any time, or stop whenever you wish." },
      { title: "Time to come back down", text: "A shower and water afterwards, with no one rushing you out." },
    ],
  },

  treatmentsTitle: "Massage and spa treatments for Delhi",
  treatmentsIntro: "The full menu is available at our Aerocity spa, 24 hours a day.",
  treatments: [
    { id: "full-body", note: "The city's favourite: a complete warm-oil massage from scalp to feet, at the pressure you choose." },
    { id: "russian", note: "Firm stroking, kneading and friction that lift circulation — the heart of any real Russian spa." },
    { id: "deep-tissue", note: "For long commutes and longer working days: slow, firm pressure into chronic knots." },
    { id: "swedish", note: "Gentle and flowing — the best introduction if you have never had a professional massage." },
    { id: "thai", note: "Oil-free and clothed, with assisted stretches. Leaves you lighter and more alert." },
    { id: "hot-stone", note: "Heated basalt stones that melt deep tension, especially welcome in Delhi's cold winter months." },
  ],

  russianSpa: {
    eyebrow: "Russian spa in Delhi",
    title: "What a genuine Russian spa should offer",
    paras: [
      "A genuine Russian spa is defined by its technique, not its marketing. Russian massage is a classical school of stroking, kneading, friction, percussion and vibration in a deliberate sequence, aimed at circulation, muscle tone and recovery, and traditionally paired with steam.",
      "Here, Russian and Indian therapists each work in the technique they are trained in, and the treatment you book is the treatment you receive, at the published price. For the airport side of the city, see [Spa in Aerocity](/spa-in-aerocity/).",
    ],
    image: "banner-russian-massage-therapist",
    imageAlt: "Therapist's hands working along a guest's back at a Russian spa in Delhi",
  },

  nearby: {
    title: "How long does it take from your part of Delhi?",
    intro: "Approximate times to Block-Asset No. 6, Aerocity. The Airport Express is the quickest option from central Delhi at rush hour.",
    // TODO(confirm): every row below.
    rows: [
      { place: "Connaught Place / New Delhi station", time: "15–20 min", note: "Airport Express to Aerocity" },
      { place: "Chanakyapuri", time: "20–25 min", note: "By road via NH-48" },
      { place: "Vasant Vihar", time: "15–20 min", note: "Via Nelson Mandela Marg" },
      { place: "Vasant Kunj", time: "12–15 min", note: "Via Mahipalpur" },
      { place: "Saket & Hauz Khas", time: "25–30 min", note: "Outer Ring Road towards NH-48" },
      { place: "Janakpuri & West Delhi", time: "25–30 min", note: "Via Palam" },
    ],
  },

  gettingHere: [
    {
      icon: "metro",
      title: "Airport Express from central Delhi",
      desc: "Board at New Delhi or Shivaji Stadium, get off at Aerocity and walk five minutes. The most predictable route at rush hour.",
    },
    {
      icon: "car",
      title: "By road from South & West Delhi",
      desc: "Head for NH-48 and the Aerocity exit, then ask for Block-Asset No. 6.",
    },
    {
      icon: "home",
      title: "Hotel or home spa",
      desc: "A certified therapist comes to your hotel or home with a table, linen and oils. WhatsApp your area to check.",
    },
  ],

  guide: {
    eyebrow: "Delhi spa guide",
    title: "Body massage price in Delhi — and how to choose a spa",
    standfirst:
      "Massage prices in Delhi range from a few hundred rupees to many thousands. The difference is rarely the massage alone; it is the setting, the therapist and what the price includes.",
    sections: [
      {
        heading: "What affects the price of a body massage in Delhi",
        paras: [
          "Duration, technique, the therapist's training, the setting (a private room with a shower, or a curtained cubicle) and the format all move the price; a hotel or home visit includes the therapist's travel. Some spas also add a late-night surcharge. We do not: the rate on our [price list](/#pricing) applies at every hour.",
        ],
      },
      {
        heading: "What a fair price should include",
        paras: [
          "A private room, fresh linen and towels, quality oils, a consultation before you start, a shower afterwards and no pressure to buy extras. If the price changes once you arrive, leave.",
        ],
      },
      {
        heading: "How to choose the best spa in Delhi",
        paras: [
          "Read the reviews on Google, not just the spa's own website. Look for a fixed address, a published menu and prices, and staff who answer questions on the phone. Ask to see the room before you pay.",
        ],
      },
    ],
    takeaways: [
      "Price depends on duration, technique, therapist, setting and format.",
      "A fair price includes a private room, fresh linen, quality oils and a shower.",
      "Judge a spa by its Google reviews, published prices and willingness to show you the room.",
    ],
  },

  faqs: [
    {
      q: "What is the price of a full body massage in Delhi?",
      a: `Prices vary widely with duration, technique and setting. At The Russian Spa Center: ${PRICE_SUMMARY.charAt(0).toLowerCase()}${PRICE_SUMMARY.slice(1)} There is no night surcharge.`,
    },
    {
      q: "Which is the best spa in Delhi?",
      a: "The right one for you has private rooms, certified therapists, published prices and hours that suit you. The Russian Spa Center in Aerocity, near IGI Airport, is open 24 hours with full body, Russian, Swedish, deep tissue, Thai and couple massage.",
    },
    {
      q: "Is there a Russian spa in Delhi open 24 hours?",
      a: "Yes. The Russian Spa Center offers Russian massage and the full spa menu 24 hours a day, 7 days a week, in Aerocity near IGI Airport.",
    },
    {
      q: "How do I reach The Russian Spa Center from central Delhi?",
      a: "Take the Airport Express from New Delhi or Shivaji Stadium station to Aerocity, then walk five minutes to Block-Asset No. 6. By road, allow 30–40 minutes from Connaught Place depending on traffic.",
    },
    {
      q: "Do you offer hotel and home spa service in Delhi?",
      a: "Yes, subject to availability. A certified therapist brings a massage table, fresh linen and oils. Send your area and preferred time on WhatsApp and we will confirm availability and the rate.",
    },
    {
      q: "Which payment methods do you accept?",
      a: "Cash, UPI, and debit or credit cards. The price is confirmed before your session starts.",
    },
  ],

  geo: { lat: 28.6139, lng: 77.209 },
  areaServedName: "New Delhi",
  containedIn: "Delhi",
};
