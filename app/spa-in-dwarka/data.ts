import type { LocationContent } from "../lib/location";
import { PRICE_SUMMARY } from "../lib/services";
import { ADDRESS_SHORT } from "../lib/site";

/**
 * Dwarka: a residential sub-city two Airport Express stops away. Angle:
 * families and working residents, Yashobhoomi convention visitors, and the
 * real choice Dwarka guests make — metro to the spa, or a home visit.
 * The spa is not in Dwarka; the copy says so plainly.
 *
 * Primary keyword: "spa in dwarka".
 *
 * TODO(confirm) before publishing — not in app/lib/site.ts:
 * - "15–20 min by road from most sectors" and every row of `nearby`
 * - home visits are offered in Dwarka (which sectors)
 */
export const DWARKA: LocationContent = {
  path: "/spa-in-dwarka/",
  areaName: "Dwarka",
  breadcrumb: "Spa in Dwarka",

  seo: {
    title: "Spa in Dwarka | Home Spa & Massage 2 Metro Stops Away",
    description:
      "Spa in Dwarka: home spa visits, or our 24x7 spa two Airport Express stops from Sector 21. Body massage in Dwarka, Thai and couple massage in private rooms.",
    ogTitle: "Spa in Dwarka — Home Spa, or a 24-Hour Spa Two Metro Stops Away",
    ogDescription:
      "Two Airport Express stops from Dwarka Sector 21: private rooms, certified therapists and the full massage menu. Or book a home spa visit in Dwarka.",
    keywords: [
      "spa in dwarka",
      "body massage in dwarka",
      "home spa in dwarka",
      "russian spa in dwarka",
      "spa near dwarka sector 21",
      "spa near yashobhoomi",
    ],
  },

  hero: {
    eyebrow: "2 Airport Express stops from Sector 21 · Open 24×7",
    h1Lead: "Spa in",
    h1Highlight: "Dwarka",
    h1Tail: ": Home Visits or a Two-Stop Metro Ride",
    lead: [
      "Looking for a spa in Dwarka? Book a home visit and a therapist brings the table, linen and oils to your flat — or ride two stops on the Airport Express from Sector 21 to our private rooms in Aerocity, open at any hour.",
    ],
    image: "thai-massage-delhi",
    imageAlt: "Therapist's hands massaging a guest's forearm — spa and home massage for Dwarka",
    facts: [
      { value: "2 stops", label: "Airport Express from Sec 21" },
      { value: "15–20 min", label: "By road from most sectors" }, // TODO(confirm)
      { value: "24×7", label: "Open every day" },
      { value: "Home", label: "Spa visits in Dwarka" }, // TODO(confirm)
    ],
  },

  quickAnswer: {
    q: "Is there a good spa near Dwarka open late?",
    a: "For Dwarka, the nearest 24-hour option is The Russian Spa Center in Aerocity, two Airport Express stops from Sector 21 or 15–20 minutes by road. Book a full body, Russian, Thai, deep tissue or couple massage in a private room, or ask for a home visit in your sector.",
  },

  intro: {
    eyebrow: "Spa in Dwarka",
    title: "A proper spa within easy reach of every Dwarka sector",
    paras: [
      "Dwarka is home to families, working professionals and a growing stream of visitors to Yashobhoomi, the convention centre in Sector 25. What most residents want is a calm, professional spa that is open when Dwarka actually has time — late in the evening, after the commute, or early on a Sunday.",
      "We are just down the line. Sector 21 to Aerocity is two stops on the Airport Express, and the drive via the Dwarka link roads is straightforward. Neighbours further north can see [Spa in Uttam Nagar](/spa-in-uttam-nagar/); the spa itself is described on [Spa in Aerocity](/spa-in-aerocity/).",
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
      title: "Home spa in Dwarka",
      desc: "A therapist comes to your flat with a table, linen and oils. WhatsApp your sector to check.",
    },
    {
      icon: "users",
      title: "Gentle options for parents",
      desc: "Light-pressure Swedish or aromatherapy for older guests, with regular check-ins.",
    },
    {
      icon: "building",
      title: "Handy for Yashobhoomi",
      desc: "In town for an expo? Unwind after a long day on your feet — three stops from Sector 25.",
    },
  ],

  bodyMassage: {
    eyebrow: "Body massage in Dwarka",
    title: "Body massage for Dwarka: at the spa or at home",
    paras: [
      "Most body massage bookings from Dwarka come down to one choice: come to the spa, or have the spa come to you. The massage is the same either way — a certified therapist, the technique you choose and the pressure you ask for.",
      "Full body massage is the usual pick. For shoulders and a lower back stiff from the commute, deep tissue goes further; for a lighter, sleepy session, Swedish or aromatherapy; to stay clothed and stretch, Thai. Compare rates on our [price list](/#pricing).",
    ],
    points: [
      { title: "After the daily commute", text: "Deep tissue or Russian massage for the shoulders, neck and lower back." },
      { title: "For parents and older guests", text: "Gentle Swedish or aromatherapy at home, at light pressure." },
      { title: "A weekend reset for two", text: "Couple massage in a private double room, side by side." },
      { title: "After a day at Yashobhoomi", text: "A full body massage with extra time on legs and feet." },
    ],
  },

  treatmentsTitle: "Spa treatments popular in Dwarka",
  treatmentsIntro: "Available at our spa two metro stops from Sector 21, and most of them as a home visit.",
  treatments: [
    { id: "full-body", note: "The all-round favourite with Dwarka families — head-to-toe warm-oil massage at your chosen pressure." },
    { id: "deep-tissue", note: "For the commuter's back: slow, firm work on the shoulders and lower back." },
    { id: "swedish", note: "The gentlest option, and the one we suggest for parents and first-time guests." },
    { id: "thai", note: "Clothed and oil-free, with assisted stretches — good for residents who run, cycle or practise yoga." },
    { id: "couple", note: "A private double room and two therapists — a weekend plan without crossing the city." },
    { id: "hotel-home", note: "A home visit in your sector, with a professional table, fresh linen and oils." },
  ],

  russianSpa: {
    eyebrow: "Russian spa near Dwarka",
    title: "A Russian spa near Dwarka, without crossing Delhi",
    paras: [
      "If you have been searching for a Russian spa in Dwarka, the nearest professional option is in Aerocity. Russian massage is a classical technique of stroking, kneading, friction, percussion and vibration that warms the muscles and gets circulation moving — firmer than Swedish, and energising rather than sleepy.",
      "Tell us what you are looking for when you book and we will confirm which therapist is available. More on how it works in our guide to the [Russian spa in Mahipalpur](/).",
    ],
    image: "hero-body-massage-aerocity",
    imageAlt: "Thumb pressure along a guest's neck and shoulder during a Russian massage for Dwarka guests",
  },

  nearby: {
    title: "Getting to the spa from Dwarka",
    intro: `Approximate travel times to ${ADDRESS_SHORT}. The metro is the most predictable option at rush hour.`,
    // TODO(confirm): every row below.
    rows: [
      { place: "Dwarka Sector 21 (metro)", time: "~10 min", note: "2 Airport Express stops + 5 min walk" },
      { place: "Yashobhoomi, Sector 25", time: "~15 min", note: "3 Airport Express stops" },
      { place: "Sectors 6–12", time: "15–20 min", note: "By road via the Dwarka link roads" },
      { place: "Sectors 13–23", time: "15–20 min", note: "Shortest by road towards NH-48" },
      { place: "Sectors 1–5", time: "20–25 min", note: "By road, or metro via Sector 21" },
      { place: "Dwarka Mor", time: "25–30 min", note: "Blue Line to Sector 21, then Airport Express" },
    ],
  },

  gettingHere: [
    {
      icon: "metro",
      title: "Airport Express metro",
      desc: "From Dwarka Sector 21, ride two stops to Aerocity. From the station it is a five-minute walk.",
    },
    {
      icon: "car",
      title: "By car or cab",
      desc: "Head towards NH-48 and Aerocity, and ask for Block-Asset No. 6. Quickest outside the evening peak.",
    },
    {
      icon: "home",
      title: "Home spa in Dwarka",
      desc: "A therapist arrives at your door with a table, linen and oils. WhatsApp your sector to check availability.",
    },
  ],

  guide: {
    eyebrow: "Dwarka spa guide",
    title: "Spa visit or home spa? A guide for Dwarka families",
    standfirst: "If you are searching for a spa in Dwarka, the first decision is where you want the massage. Here is how to choose.",
    sections: [
      {
        heading: "When the spa is the better choice",
        paras: [
          "Choose the spa for the full experience: a quiet private room away from household noise, a shower, and steam where available. It is also the easier option for a couple massage, which needs a double room and two therapists.",
        ],
      },
      {
        heading: "When a home visit makes more sense",
        paras: [
          "Choose a home visit on weeknights, when you want to sleep straight after, or when booking for a parent who would rather not travel. Clear space for a massage table, roughly two metres by one, and keep the room warm; the therapist brings the rest.",
        ],
      },
      {
        heading: "Booking for an older parent",
        paras: [
          "Start with 60 minutes of Swedish or aromatherapy at light pressure. Mention blood pressure, diabetes, joint replacements, recent surgery or medication when you book, and check with a doctor if you are unsure.",
        ],
      },
    ],
    takeaways: [
      "Aerocity is two Airport Express stops from Dwarka Sector 21.",
      "Choose the spa for the full setting and couple massage; choose home spa for weeknights and parents.",
      "Share any medical conditions when booking so the therapist can adapt the session.",
    ],
  },

  faqs: [
    {
      q: "Do you offer home spa service in Dwarka?",
      a: "Yes, subject to availability. A certified therapist visits with a professional massage table, fresh linen and oils. Send your sector and preferred time on WhatsApp to confirm.",
    },
    {
      q: "Is there a spa in Dwarka open late at night?",
      a: "The nearest 24-hour option is The Russian Spa Center in Aerocity, two Airport Express stops from Dwarka Sector 21 and 15–20 minutes by road from most sectors. Home visits are available too.",
    },
    {
      q: "What is the price of a body massage for Dwarka guests?",
      a: `${PRICE_SUMMARY} Home visits in Dwarka are quoted on WhatsApp based on your sector.`,
    },
    {
      q: "How do I reach the spa from Dwarka by metro?",
      a: "Take the Airport Express from Dwarka Sector 21 to Aerocity — two stops — then walk five minutes to Block-Asset No. 6. From Yashobhoomi (Sector 25) it is three stops.",
    },
    {
      q: "Which massage is best for a daily commuter?",
      a: "Deep tissue massage suits stiff shoulders, neck and lower back because it works into the deeper muscle layers. If you prefer lighter pressure, choose a full body massage and ask for extra time on your back.",
    },
    {
      q: "Can we book a couple massage from Dwarka?",
      a: "Yes. Couple massage takes place at our Aerocity spa in a private double room with two therapists working side by side.",
    },
  ],

  geo: { lat: 28.5921, lng: 77.046 },
  areaServedName: "Dwarka, New Delhi",
  containedIn: "New Delhi",
};
