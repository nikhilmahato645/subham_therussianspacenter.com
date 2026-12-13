import type { LocationContent } from "../lib/location";
import { PRICE_SUMMARY } from "../lib/services";
import { ADDRESS } from "../lib/site";

/** "Block-Asset No. 6": the short form of the street address, read from site.ts. */
const ASSET = ADDRESS.street.split(",")[0];

/**
 * Dwarka: a residential sub-city two Airport Express stops away. Primary
 * keyword: "spa in dwarka". The premises is in Aerocity, not Dwarka, so the
 * copy never claims a Dwarka address: it offers the two honest answers —
 * home spa in Dwarka, or the spa two metro stops away.
 */
export const DWARKA: LocationContent = {
  path: "/spa-in-dwarka/",
  areaName: "Dwarka",
  breadcrumb: "Spa in Dwarka",

  seo: {
    title: "Spa in Dwarka | Body Massage & Home Spa Visits, Open 24x7",
    description:
      "Spa in Dwarka made easy: book a home spa visit, or ride two Airport Express stops from Sector 21 to our 24x7 spa with private rooms. Book on WhatsApp.",
    ogTitle: "Spa in Dwarka — Home Spa Visits or a 24-Hour Spa Two Stops Away",
    ogDescription:
      "Two Airport Express stops from Dwarka Sector 21: private rooms, certified therapists and the full massage menu. Or book a home spa visit in Dwarka.",
    keywords: [
      "spa in dwarka",
      "best spa in dwarka",
      "home spa in dwarka",
      "body massage in dwarka",
      "full body massage in dwarka",
      "russian spa in dwarka",
      "spa near dwarka sector 21",
      "spa near yashobhoomi",
    ],
  },

  hero: {
    eyebrow: "2 metro stops from Dwarka Sector 21 · Open 24×7",
    h1Lead: "",
    h1Highlight: "Spa in Dwarka",
    h1Tail: ": Home Visits or a 24-Hour Spa Two Metro Stops Away",
    lead: [
      "Searching for a spa in Dwarka that is open when you are actually free? The Russian Spa Center is two Airport Express stops from Sector 21, with private rooms, certified therapists and the full massage menu at any hour.",
      "Rather stay in? Book a home visit and a therapist brings the table, linen and oils to your flat.",
    ],
    image: "thai-massage-delhi",
    imageAlt: "Therapist giving a clothed Thai massage to a guest lying face-down, for guests from Dwarka",
    facts: [
      { value: "2 stops", label: "Airport Express from Sec 21" },
      // TODO(confirm): road time from most Dwarka sectors.
      { value: "15–20 min", label: "By road from most sectors" },
      { value: "24×7", label: "Open every day" },
      { value: "Home", label: "Spa visits in Dwarka" },
    ],
  },

  quickAnswer: {
    q: "Where can I find the best spa near Dwarka?",
    a: "The Russian Spa Center is a 24-hour day spa two Airport Express stops from Dwarka Sector 21, or 15–20 minutes by road from most sectors. It offers full body, Russian, Thai, deep tissue and couple massage in private rooms, plus home visits across Dwarka. Book by WhatsApp or phone.",
  },

  intro: {
    eyebrow: "For Dwarka residents",
    title: "A spa for Dwarka: two metro stops away, or at your door",
    paras: [
      "Dwarka is home to families, working professionals and a growing number of visitors to Yashobhoomi, the India International Convention & Expo Centre in Sector 25. What the sub-city is short of is a calm, professional spa that is open when Dwarka actually has time: late evening, after the commute, or on a Sunday morning.",
      `Our spa sits at ${ASSET}, Aerocity, two stops from Sector 21 on the Airport Express Line and a straightforward drive towards NH-48. It is the same [spa in Aerocity](/spa-in-aerocity/) that airport travellers use: private rooms, fresh linen for every guest, a shower, and therapists who ask what you need before they start.`,
      "And when leaving the house is the last thing you want, our home spa in Dwarka brings the same treatment to your flat.",
    ],
  },

  highlightsTitle: "Why Dwarka chooses us",
  highlights: [
    {
      icon: "metro",
      title: "Two metro stops away",
      desc: "Sector 21 to Aerocity on the Airport Express, then a five-minute walk. No traffic, no parking.",
    },
    {
      icon: "home",
      title: "Home visits across Dwarka",
      // TODO(confirm): which Dwarka sectors (and the Dwarka Expressway) home visits cover.
      desc: "A therapist comes to your sector with everything needed. WhatsApp your address to check.",
    },
    {
      icon: "users",
      title: "Comfortable for every age",
      desc: "Gentle pressure options for parents and older guests, with regular check-ins.",
    },
    {
      icon: "building",
      title: "Handy for Yashobhoomi",
      desc: "In town for an expo? The spa is three Airport Express stops from Sector 25.",
    },
  ],

  bodyMassage: {
    eyebrow: "At the spa or at home",
    title: "Body massage in Dwarka: at the spa or at home",
    paras: [
      "Most body massage bookings from Dwarka come down to one decision: come to the spa, or have the spa come to you. The massage is the same either way, with a certified therapist, the technique you choose and the pressure you ask for.",
      "Full body massage is the usual choice: warm oil over back, shoulders, arms, legs, feet and scalp. Deep tissue goes further into a commuter's stiff lower back, Swedish or aromatherapy suits a lighter, sleepy session, and Thai keeps you clothed while it stretches you out. Rates for every option are on our [price list](/#pricing).",
    ],
    points: [
      { title: "After the daily commute", text: "Deep tissue or Russian massage for tight shoulders, neck and lower back." },
      { title: "For parents and older guests", text: "Gentle Swedish or aromatherapy at home, with light pressure." },
      { title: "A weekend reset for two", text: "Couple massage in a private double room at the spa." },
      { title: "After a day at Yashobhoomi", text: "A full body massage with extra time on tired feet and legs." },
    ],
  },

  treatmentsTitle: "Massages Dwarka guests book most",
  treatmentsIntro: "Available at our spa two metro stops from Sector 21, and most of them as a home visit in Dwarka.",
  treatments: [
    { id: "full-body", note: "The all-round favourite with Dwarka families: head-to-toe warm-oil massage at your chosen pressure." },
    { id: "deep-tissue", note: "For the commuter's back: slow, firm work where hours on the road or in an office chair collect." },
    { id: "swedish", note: "Light-to-medium gliding strokes, and the option we suggest for parents and first-time guests." },
    { id: "thai", note: "Clothed and oil-free with assisted stretches; a good fit if you run, cycle or practise yoga." },
    { id: "russian", note: "A firm, energising classical technique that lifts circulation after a long week." },
    { id: "aromatherapy", note: "Essential-oil massage for stress and sleep, popular as a weeknight home visit." },
    { id: "couple", note: "A private double room and two therapists side by side: a weekend plan without crossing the city." },
    { id: "hotel-home", note: "Home spa in Dwarka: a therapist visits with a professional table, fresh linen and oils." },
  ],

  russianSpa: {
    eyebrow: "Russian massage",
    title: "Looking for a Russian spa in Dwarka?",
    paras: [
      "The nearest professional option is a short ride away in Aerocity. Russian massage is a classical technique of stroking, kneading, friction, percussion and vibration that warms the muscles and gets circulation moving. It is firmer than Swedish and leaves you energised rather than drowsy.",
      "Russian and Indian therapists on our team each work in the technique they are trained in, so mention what you are looking for when you book. For the full Russian spa experience with steam, read about our [Russian spa in Mahipalpur](/), right next to Aerocity.",
    ],
    image: "neck-massage-therapist",
    imageAlt: "Masked therapist giving a head massage to a guest lying face-up, for guests near Dwarka",
  },

  nearby: {
    title: "Getting to the spa from Dwarka",
    intro: `Approximate travel times to ${ASSET}, Aerocity. The metro is the most predictable option at rush hour.`,
    // TODO(confirm): every travel time in this table.
    rows: [
      { place: "Dwarka Sector 21 (metro)", time: "~10 min", note: "2 Airport Express stops + 5 min walk" },
      { place: "Yashobhoomi, Sector 25", time: "~15 min", note: "3 Airport Express stops" },
      { place: "Sectors 6–12", time: "15–20 min", note: "By road towards NH-48" },
      { place: "Sectors 13–23", time: "15–20 min", note: "Shortest by road" },
      { place: "Sectors 1–5", time: "20–25 min", note: "By road, or metro via Sector 21" },
      { place: "Palam", time: "15–20 min", note: "By road via NH-48" },
      { place: "Dwarka Mor", time: "25–30 min", note: "Blue Line to Sector 21, then Airport Express" },
    ],
  },

  gettingHere: [
    {
      icon: "metro",
      title: "Airport Express metro",
      desc: `From Dwarka Sector 21, ride two stops to Aerocity, then walk five minutes to ${ASSET}.`,
    },
    {
      icon: "car",
      title: "By car or cab",
      desc: "Head towards NH-48 and Aerocity: about 15–20 minutes from most sectors outside the evening peak.",
    },
    {
      icon: "home",
      title: "Home spa in Dwarka",
      desc: "A therapist arrives with a table, linen and oils. WhatsApp your sector to check availability.",
    },
  ],

  guide: {
    eyebrow: "Dwarka spa guide",
    title: "Home spa in Dwarka or a spa visit? A guide for families",
    standfirst:
      "Booking a massage from Dwarka is easy once you have decided where you want it. Here is how our Dwarka guests usually choose.",
    sections: [
      {
        heading: "When the spa is the better choice",
        paras: [
          "Choose the spa for the full experience: a quiet room away from household noise, a shower, and steam before your massage where available. It is also the only option for a couple massage, which needs a double room and two therapists. On the metro the trip is quick and predictable, and late-evening slots are usually free.",
        ],
      },
      {
        heading: "When a home visit makes more sense",
        paras: [
          "Choose a home visit on weeknights after a long commute, when you want to sleep straight after, or when booking for a parent who would rather not travel. Clear space for a massage table (roughly two metres by one), keep the room warm and have towels ready. Message us a few hours ahead with your sector and preferred time.",
        ],
      },
      {
        heading: "Booking a massage for an older parent",
        paras: [
          "For older guests we suggest 60 minutes of Swedish or aromatherapy at light-to-medium pressure. Tell us about blood pressure, diabetes, joint replacements, recent surgery or medication when you book so the therapist can adapt, and check with a doctor if you are unsure. Not sure which massage fits? Our [treatment menu](/#services) describes each one.",
        ],
      },
    ],
    takeaways: [
      "Aerocity is two Airport Express stops from Dwarka Sector 21.",
      "Choose the spa for the full setting and couple massage, and home spa in Dwarka for weeknights and parents.",
      "For older guests, start with 60 minutes of gentle Swedish or aromatherapy.",
      "Share any medical conditions when booking.",
    ],
  },

  faqs: [
    {
      q: "Is there a good spa near Dwarka open late at night?",
      a: "Yes. The Russian Spa Center is open 24 hours, two Airport Express stops from Dwarka Sector 21 and 15–20 minutes by road from most sectors. Late-evening and after-midnight slots are usually available the same day.",
    },
    {
      q: "Do you offer home spa service in Dwarka?",
      a: "Yes. Our home spa in Dwarka sends a certified therapist to your flat with a professional massage table, fresh linen and oils. Send your sector and preferred time on WhatsApp to confirm availability.",
    },
    {
      q: "What is the price of a body massage for Dwarka guests?",
      a: `${PRICE_SUMMARY} Home visits in Dwarka are quoted on WhatsApp based on your sector.`,
    },
    {
      q: "How do I reach the spa from Dwarka by metro?",
      a: `Take the Airport Express Line from Dwarka Sector 21 to Aerocity, two stops and about ten minutes, then walk five minutes to ${ASSET}. From Yashobhoomi in Sector 25 it is three stops.`,
    },
    {
      q: "Is massage suitable for older family members?",
      a: "Usually, yes. A gentle Swedish or aromatherapy massage at light pressure suits most older guests. Mention any medical conditions, medication or recent surgery when booking, and check with a doctor if you are unsure.",
    },
    {
      q: "Can we book a couple massage from Dwarka?",
      a: "Yes. Couple massage takes place at our Aerocity spa in a private double room with two therapists working side by side. Book a few hours ahead, especially for weekend evenings.",
    },
  ],

  geo: { lat: 28.5921, lng: 77.046 },
  areaServedName: "Dwarka, New Delhi",
  containedIn: "New Delhi",
};
