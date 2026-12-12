import type { LocationContent } from "../lib/location";
import { PRICE_SUMMARY } from "../lib/services";

/**
 * Dwarka: a residential sub-city two Airport Express stops away. Angle:
 * families and working residents, Yashobhoomi convention visitors, and the
 * real choice Dwarka guests make — metro to the spa, drive, or home visit.
 * New page (the old site had none for Dwarka).
 */
export const DWARKA: LocationContent = {
  path: "/spa-in-dwarka/",
  areaName: "Dwarka",
  breadcrumb: "Spa in Dwarka",

  seo: {
    title: "Spa in Dwarka | Best Body Massage & Home Spa in Dwarka 24x7",
    description:
      "Best spa for Dwarka: full body massage, Russian & Thai massage, couple spa and home spa visits. Two Airport Express stops from Sector 21. Open 24x7.",
    ogTitle: "Spa in Dwarka — Body Massage, Home Spa & 24-Hour Spa Nearby",
    ogDescription:
      "Two metro stops from Dwarka Sector 21: private rooms, certified therapists and the full massage menu. Or book a home spa visit in Dwarka.",
    keywords: [
      "spa in dwarka",
      "best spa in dwarka",
      "body massage in dwarka",
      "best body massage in dwarka",
      "full body massage in dwarka",
      "russian spa in dwarka",
      "home spa in dwarka",
      "spa near dwarka sector 21",
      "spa near yashobhoomi",
      "massage centre dwarka",
    ],
  },

  hero: {
    eyebrow: "2 metro stops from Dwarka Sector 21 · Open 24×7",
    h1Lead: "Best Spa & Body Massage in",
    h1Highlight: "Dwarka",
    h1Tail: ", Delhi",
    lead: [
      "Dwarka is one of Delhi's best-planned neighbourhoods, and one of the most tiring commutes. The Russian Spa Center is a short hop away — two stops on the Airport Express from Sector 21 — with private rooms, certified therapists and the full massage menu at any hour.",
      "Rather stay home? Book a home spa visit anywhere in Dwarka and a therapist brings the table, linen and oils to you.",
    ],
    image: "thai-massage-delhi",
    imageAlt: "Body massage for Dwarka guests at The Russian Spa Center",
    facts: [
      { value: "2 stops", label: "Airport Express from Sec 21" },
      { value: "15–20 min", label: "By road from most sectors" },
      { value: "24×7", label: "Open every day" },
      { value: "Home", label: "Spa visits in Dwarka" },
    ],
  },

  quickAnswer: {
    q: "Where can I find the best spa near Dwarka?",
    a: "The Russian Spa Center is a 24-hour day spa two Airport Express stops from Dwarka Sector 21, or 15–20 minutes by road from most sectors. It offers full body, Russian, Thai, deep tissue and couple massage in private rooms, plus home spa visits across Dwarka — book by WhatsApp or phone.",
  },

  intro: {
    eyebrow: "Spa in Dwarka",
    title: "A proper spa within easy reach of every Dwarka sector",
    paras: [
      "Dwarka is home to families, working professionals and a growing number of visitors to Yashobhoomi, the India International Convention & Expo Centre in Sector 25. What it is short of is a calm, professional spa that is open when Dwarka actually has time — late in the evening, after the commute, or on a Sunday morning.",
      "The Russian Spa Center fills that gap from just down the road. Our spa sits at Block-Asset No. 6, Aerocity, which is two stops from Dwarka Sector 21 on the Airport Express Line and a straightforward drive via the Dwarka link roads. Private rooms, fresh linen for every guest, a shower, and therapists who take the time to ask what you need.",
      "And because not every Dwarka guest wants to leave home after a long day, our home spa service brings the same treatment to your flat — the table, linen and oils included.",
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
      title: "Home spa across Dwarka",
      desc: "Sectors 1 to 29 and along the Dwarka Expressway — a therapist comes to you with everything needed.",
    },
    {
      icon: "users",
      title: "Comfortable for every age",
      desc: "Gentle pressure options for parents and older guests, and a therapist who checks in throughout.",
    },
    {
      icon: "building",
      title: "Handy for Yashobhoomi",
      desc: "In town for an expo? Unwind after a long day on your feet — three Airport Express stops from Sector 25.",
    },
  ],

  bodyMassage: {
    eyebrow: "Body massage in Dwarka",
    title: "Body massage for Dwarka: at the spa or at home",
    paras: [
      "Most body massage bookings from Dwarka come down to one decision: come to the spa, or have the spa come to you. The massage itself is the same either way — a certified therapist, the technique you choose and the pressure you ask for.",
      "Our full body massage is the usual choice: warm oil worked over back, shoulders, arms, legs, feet and scalp. For the lower back and shoulders that a daily commute leaves stiff, deep tissue goes further. For a lighter, sleep-inducing session, choose Swedish or aromatherapy; to stay clothed and stretch out, choose Thai.",
      "Visiting the spa gives you the full setting — a quiet private room, a shower and, where available, steam before your massage. A home visit saves the trip, which matters on a weeknight or when you are booking for a parent.",
    ],
    points: [
      {
        title: "After the daily commute",
        text: "Deep tissue or Russian massage for tight shoulders, neck and lower back.",
      },
      {
        title: "For parents and older guests",
        text: "Gentle Swedish or aromatherapy at home, with light pressure and regular check-ins.",
      },
      {
        title: "A weekend reset for two",
        text: "Couple massage in a private double room — two therapists, side by side.",
      },
      {
        title: "After a day at Yashobhoomi",
        text: "Foot-and-leg focused full body massage for hours spent standing on expo floors.",
      },
    ],
  },

  treatmentsTitle: "Spa treatments popular in Dwarka",
  treatmentsIntro:
    "Available at our spa two metro stops from Sector 21 — and most of them as a home visit anywhere in Dwarka.",
  treatments: [
    {
      id: "full-body",
      note: "The all-round favourite with Dwarka families and professionals — head-to-toe warm-oil massage at your chosen pressure.",
    },
    {
      id: "deep-tissue",
      note: "For the commuter's back: slow, firm work on the shoulders and lower back that hours on the road or in an office chair leave behind.",
    },
    {
      id: "swedish",
      note: "Light-to-medium gliding strokes. The gentlest option, and the one we recommend for parents and first-time guests.",
    },
    {
      id: "thai",
      note: "Clothed and oil-free, with assisted stretches. A good fit for active Dwarka residents who run, cycle or practise yoga.",
    },
    {
      id: "russian",
      note: "A firm, energising classical Russian massage that lifts circulation — great after a long week or a long walk around an expo.",
    },
    {
      id: "aromatherapy",
      note: "Essential-oil massage for stress and sleep. Popular as a home visit on weeknights.",
    },
    {
      id: "couple",
      note: "A private double room, two therapists, side-by-side sessions — a weekend plan without crossing the city.",
    },
    {
      id: "hotel-home",
      note: "Home spa across Dwarka's sectors and along the Dwarka Expressway, with a professional table, linen and oils.",
    },
  ],

  russianSpa: {
    eyebrow: "Russian spa near Dwarka",
    title: "A Russian spa near Dwarka, without crossing Delhi",
    paras: [
      "If you have been searching for a Russian spa in Dwarka, the nearest professional option is twenty minutes away in Aerocity. Russian massage is a structured, classical technique — stroking, kneading, friction, percussion and vibration — that warms the muscles and gets circulation moving. It is firmer than Swedish and leaves you energised rather than drowsy.",
      "Our Russian and Indian therapists each specialise in the techniques they are trained in. Tell us what you are looking for when you book and we will confirm who is available — and if the trip does not suit you tonight, the same massage can be booked as a home visit in Dwarka.",
      "See how a Russian spa works for travellers on our [Spa in Aerocity](/spa-in-aerocity/) page.",
    ],
    image: "neck-massage-therapist",
    imageAlt: "Therapist giving a Russian-style neck and shoulder massage near Dwarka",
  },

  nearby: {
    title: "Getting to the spa from Dwarka",
    intro: "Approximate travel times to Block-Asset No. 6, Aerocity. The metro is the most predictable option at rush hour.",
    rows: [
      { place: "Dwarka Sector 21 (metro)", time: "~10 min", note: "2 stops on the Airport Express + 5 min walk" },
      { place: "Yashobhoomi, Sector 25", time: "~15 min", note: "3 stops on the Airport Express" },
      { place: "Sectors 6–12", time: "15–20 min", note: "By road via the Dwarka link roads" },
      { place: "Sectors 1–5", time: "20–25 min", note: "By road; or metro via Sector 21" },
      { place: "Sectors 13–23", time: "15–20 min", note: "Shortest by road towards NH-48" },
      { place: "Dwarka Expressway", time: "15–25 min", note: "Home visits available" },
      { place: "Palam", time: "15–20 min", note: "By road via Palam and NH-48" },
      { place: "Dwarka Mor", time: "25–30 min", note: "Blue Line to Sector 21, then Airport Express" },
    ],
  },

  gettingHere: [
    {
      icon: "metro",
      title: "Airport Express metro",
      desc: "From Dwarka Sector 21, ride two stops to Aerocity. From the station it is a five-minute walk to Asset No. 6.",
    },
    {
      icon: "car",
      title: "By car or cab",
      desc: "Head towards NH-48 and Aerocity; ask for Block-Asset No. 6. Fifteen to twenty minutes from most sectors outside the evening peak.",
    },
    {
      icon: "home",
      title: "Home spa in Dwarka",
      desc: "Book a home visit and a therapist arrives at your door with a table, linen and oils. WhatsApp your sector to check availability.",
    },
  ],

  guide: {
    eyebrow: "Dwarka spa guide",
    title: "Spa visit or home spa? A guide for Dwarka families",
    standfirst:
      "Booking a massage from Dwarka is easy once you have decided where you want it. Here is how our Dwarka guests usually choose — and what to ask before you book either option.",
    sections: [
      {
        heading: "When the spa is the better choice",
        paras: [
          "Choose the spa when you want the full experience: a quiet private room away from household noise, a shower, and the option of steam before your massage. It is also the easier option for a couple massage, which needs a double room and two therapists working side by side. On the metro it is a quick, predictable trip, and late-evening slots are almost always available.",
        ],
      },
      {
        heading: "When a home visit makes more sense",
        paras: [
          "Choose a home visit for weeknights after a long commute, for a massage you want to fall asleep straight after, or when booking for a parent who would rather not travel. Make space for a massage table (roughly two metres by one), keep the room warm, and have a towel or two ready. Our therapist brings the table, linen and oils.",
          "Home visits are subject to therapist availability, so message us a few hours ahead with your sector and preferred time.",
        ],
      },
      {
        heading: "Booking a massage for an older parent",
        paras: [
          "For older guests we recommend Swedish or aromatherapy at light-to-medium pressure, 60 minutes to start with. Let us know about blood pressure, diabetes, joint replacements, recent surgery or any medication when you book, so the therapist can adapt the session. If in doubt about a medical condition, check with the doctor first — a good spa will always ask.",
        ],
      },
      {
        heading: "Which massage to choose",
        paras: [
          "Full body massage for general tiredness, deep tissue for persistent back and shoulder pain, Thai for flexibility, Swedish or aromatherapy for stress and sleep. If you are still unsure, our [treatment menu](/#services) describes each one — or simply tell us how you feel and we will suggest the right session.",
        ],
      },
    ],
    takeaways: [
      "Aerocity is two Airport Express stops from Dwarka Sector 21 — about ten minutes.",
      "Choose the spa for the full setting and couple massage; choose home spa for weeknights and parents.",
      "For older guests, start with 60 minutes of Swedish or aromatherapy at gentle pressure.",
      "Share any medical conditions when booking so the therapist can adapt the session.",
    ],
  },

  faqs: [
    {
      q: "Is there a good spa near Dwarka open late at night?",
      a: "Yes. The Russian Spa Center is open 24 hours, two Airport Express stops from Dwarka Sector 21 and 15–20 minutes by road from most sectors. Late-evening and post-midnight slots are usually available the same day.",
    },
    {
      q: "Do you offer home spa service in Dwarka?",
      a: "Yes. A certified therapist can visit your home anywhere in Dwarka, including along the Dwarka Expressway, with a professional massage table, fresh linen and oils. Send your sector and preferred time on WhatsApp to confirm availability.",
    },
    {
      q: "What is the price of a body massage for Dwarka guests?",
      a: `${PRICE_SUMMARY} Home visits in Dwarka are quoted on WhatsApp based on your sector.`,
    },
    {
      q: "How do I reach the spa from Dwarka by metro?",
      a: "Take the Airport Express Line from Dwarka Sector 21 to Aerocity — two stops, about ten minutes — then walk five minutes to Block-Asset No. 6, Aerocity. From Yashobhoomi (Sector 25) it is three stops.",
    },
    {
      q: "Which massage is best for a daily commuter?",
      a: "Deep tissue massage suits commuters with stiff shoulders, neck and lower back, because it works into the deeper muscle layers. If you prefer lighter pressure, choose a full body massage and ask the therapist to focus on your back.",
    },
    {
      q: "Is massage suitable for older family members?",
      a: "Usually, yes — a gentle Swedish or aromatherapy massage at light pressure is suitable for most older guests. Mention any medical conditions, medication or recent surgery when booking, and check with a doctor if you are unsure.",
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
