import type { LocationContent } from "../lib/location";
import { PRICE_SUMMARY } from "../lib/services";
import { ADDRESS, ADDRESS_ONE_LINE } from "../lib/site";

/** "Block-Asset No. 6": the short form of the street address, read from site.ts. */
const ASSET = ADDRESS.street.split(",")[0];

/**
 * Aerocity is the premises itself. Primary keyword: "spa in aerocity".
 * Angle: the hospitality district — travellers, hotel guests, late arrivals,
 * Worldmark offices. This URL ranked on the old site, so it keeps its path.
 *
 * Cannibalisation: the home page owns "russian spa in aerocity" (and the
 * Mahipalpur cluster), so this page does not target that phrase; its Russian
 * massage section links to the home page instead.
 */
export const AEROCITY: LocationContent = {
  path: "/spa-in-aerocity/",
  areaName: "Aerocity",
  breadcrumb: "Spa in Aerocity",

  seo: {
    title: "Spa in Aerocity | 24-Hour Body Massage Near IGI Airport",
    description:
      "Spa in Aerocity open 24x7 near IGI Airport: full body massage, Russian massage and couple sessions in private rooms, or at your hotel. Book on WhatsApp.",
    ogTitle: "Spa in Aerocity — Open 24 Hours, Minutes From Your Hotel",
    ogDescription:
      "A private day spa in the Aerocity hospitality district: full body, Russian and couple massage at any hour, or a therapist sent to your hotel room.",
    keywords: [
      "spa in aerocity",
      "best spa in aerocity",
      "body massage in aerocity",
      "24 hour spa in aerocity",
      "luxury spa in aerocity",
      "spa near delhi airport",
      "spa in aerocity delhi",
      "hotel room spa aerocity",
    ],
  },

  hero: {
    eyebrow: `${ASSET}, Aerocity · Open 24×7`,
    h1Lead: "Best",
    h1Highlight: "Spa in Aerocity",
    h1Tail: ", Open 24 Hours Near IGI Airport",
    lead: [
      "Need a spa in Aerocity that keeps a traveller's hours? The Russian Spa Center is a private day spa inside the hospitality district, offering full body, Russian, Swedish, deep tissue, Thai and couple massage in closed, spotless rooms.",
      "We never close. A 1 AM arrival, an after-dinner unwind or a reset before an early flight is a short walk or ride from your hotel.",
    ],
    image: "luxury-spa-suite-aerocity",
    imageAlt: "Two therapists giving a side-by-side couple massage in a softly lit double room in Aerocity",
    facts: [
      { value: "24×7", label: "Open every day" },
      // TODO(confirm): walking/driving time from the Aerocity hotels.
      { value: "2–5 min", label: "From Aerocity hotels" },
      // TODO(confirm): drive time from IGI Terminal 3 (home page and llms.txt also say ~10 min).
      { value: "~10 min", label: "From IGI Terminal 3" },
      { value: "Private", label: "Single & couple rooms" },
    ],
  },

  quickAnswer: {
    q: "Which is the best spa in Aerocity?",
    a: `Choose one that is open when you land, close to your hotel and fully private. The Russian Spa Center, at ${ASSET}, is open 24 hours, a few minutes from the Aerocity hotels, and offers full body, Russian, Swedish, deep tissue, Thai and couple massage in private rooms.`,
  },

  intro: {
    eyebrow: "Day spa · Aerocity, New Delhi",
    title: "A 24-hour spa in Aerocity, built around a traveller's clock",
    paras: [
      "Aerocity is Delhi's front door: hotels, the Worldmark office towers and the Airport Express metro, full of people tired in the same way. Stiff from a flight, wired from a late meeting, or too far from home to switch off.",
      "That is who The Russian Spa Center was built for: a private room, a therapist who asks about pressure and problem areas first, fresh linen and a shower afterwards. No crowded lounge, and no rush at the end.",
      "Plenty of our guests are not travelling at all. Regulars come over from Mahipalpur next door, ride the Airport Express from [Dwarka](/spa-in-dwarka/), or drive in from [Gurgaon](/spa-in-gurgaon/) and [South Delhi](/spa-in-delhi/), because Aerocity is easy to reach and calm after dark.",
    ],
  },

  highlightsTitle: "Why Aerocity guests book with us",
  highlights: [
    {
      icon: "moon",
      title: "Open through the night",
      desc: "Book at 11 PM or 3 AM: the same therapists, the same rate, no night surcharge.",
    },
    {
      icon: "bed",
      title: "Hotel room visits",
      desc: "A therapist can come to your Aerocity hotel room with a table, linen and oils, where the hotel allows it.",
    },
    {
      icon: "timer",
      title: "Planned around your flight",
      desc: "Share your departure time and we plan the session backwards from it, shower included.",
    },
    {
      icon: "briefcase",
      title: "Discreet and business-friendly",
      desc: "Quick to confirm and easy to fit between meetings at Worldmark or a conference hotel.",
    },
  ],

  bodyMassage: {
    eyebrow: "Body massage",
    title: "Body massage in Aerocity for every kind of tired",
    paras: [
      "A body massage in Aerocity is usually booked for one of three reasons: recovery after a flight, relief after a week at a desk, or an hour of quiet. Each needs something different, so our therapists start with a short consultation rather than a fixed routine.",
      "The full body massage covers back, shoulders, neck, arms, legs, feet and scalp with warm oil at the pressure you choose. Deep tissue works slower and firmer into shoulder and lower-back knots; Thai massage keeps you clothed and uses stretching instead of oil.",
      "Every session at our spa in Aerocity runs in a private room, and the [published rate](/#pricing) is the same at 3 AM as at 3 PM.",
    ],
    points: [
      {
        title: "After a long-haul flight",
        text: "Full body or Russian massage focused on the hips, lower back and calves.",
      },
      {
        title: "After a week of meetings",
        text: "Deep tissue or head, neck & shoulder work for laptop posture and tension headaches.",
      },
      {
        title: "To sleep before an early departure",
        text: "Slow Swedish or aromatherapy, timed so you are back in your room soon after.",
      },
      {
        title: "For two",
        text: "Couple massage in a private double room, popular for anniversaries during a Delhi stopover.",
      },
    ],
  },

  treatmentsTitle: "Massages Aerocity guests book most",
  treatmentsIntro: "The full menu is available at our spa in Aerocity and, for most treatments, in your hotel room.",
  treatments: [
    { id: "full-body", note: "Our most booked treatment from the hotels: warm oil, head to toe, at your chosen pressure." },
    { id: "russian", note: "Brisk kneading and friction that wake up stiff legs and backs after hours in a plane seat." },
    { id: "deep-tissue", note: "Slow, firm work on the neck, shoulders and lower back that a week of laptops leaves behind." },
    { id: "swedish", note: "Long, gliding strokes at light-to-medium pressure: the gentlest way to settle jet lag." },
    { id: "thai", note: "No oil and fully clothed, so there is no need to shower between meetings." },
    { id: "aromatherapy", note: "Lavender or vetiver blends worked slowly. Book it late if you need sleep before a 6 AM flight." },
    { id: "couple", note: "Two therapists, one private double room: a favourite with couples on a Delhi stopover." },
    { id: "hotel-home", note: "Stay in your room: a therapist arrives at your Aerocity hotel with a table, fresh linen and oils." },
  ],

  russianSpa: {
    eyebrow: "Russian massage",
    title: "Russian massage in Aerocity, explained",
    paras: [
      "Russian massage is a structured technique of stroking, kneading, friction, percussion and vibration from Russian sports and clinical practice. It is firmer and more energising than Swedish, and especially good at restoring circulation in legs and backs that have been sitting for hours.",
      "Russian and Indian therapists on our team each work in the technique they know best, and steam beforehand, where available, helps the muscles release faster. For the full story, including the banya tradition, read our guide to the [Russian spa in Mahipalpur](/).",
    ],
    image: "body-massage-for-men",
    imageAlt: "Therapist applying firm forearm pressure to a guest's upper back during a massage in Aerocity",
  },

  nearby: {
    title: "How far is the spa from your Aerocity hotel?",
    intro: `Approximate times from ${ASSET}, Aerocity. Allow extra time in the evening rush.`,
    // TODO(confirm): every travel time in this table, and that Lemon Tree Premier & Red Fox share the Asset No. 6 plot.
    rows: [
      { place: "Lemon Tree Premier & Red Fox", time: "1–2 min", note: "Same Asset No. 6 plot, a short walk" },
      { place: "JW Marriott Aerocity", time: "3–5 min", note: "Short walk or ride across the district" },
      { place: "Pullman & Novotel Aerocity", time: "3–5 min", note: "Through the Aerocity plaza" },
      { place: "Andaz Delhi", time: "3–5 min", note: "Easy for late-night bookings" },
      { place: "Holiday Inn · ibis · Aloft", time: "3–5 min", note: "Around the Aerocity loop" },
      { place: "Worldmark 1, 2 & 3", time: "3–5 min", note: "Lunch-break head & shoulder sessions" },
      { place: "Aerocity Metro Station", time: "5 min walk", note: "Airport Express Line" },
      { place: "IGI Airport Terminal 3", time: "10–12 min", note: "Via NH-48 / Airport Road" },
      { place: "IGI Airport Terminal 1", time: "15–20 min", note: "Domestic departures" },
    ],
  },

  gettingHere: [
    {
      icon: "plane",
      title: "Straight from the airport",
      desc: `From Terminal 3, follow Airport Road towards Aerocity and ask for ${ASSET}. Around 10–12 minutes outside rush hour.`,
    },
    {
      icon: "metro",
      title: "By Airport Express metro",
      desc: "Get off at Aerocity station on the Airport Express Line; the spa is a five-minute walk into the hospitality district.",
    },
    {
      icon: "bed",
      title: "Or stay at your hotel",
      desc: "Book a room visit and a therapist brings everything needed. WhatsApp your hotel name to check availability.",
    },
  ],

  guide: {
    eyebrow: "Aerocity spa guide",
    title: "Hotel spa or day spa near Delhi Airport? How to choose",
    standfirst:
      "Most Aerocity hotels have a spa of their own, so why do so many guests book a day spa in Aerocity instead? It usually comes down to hours, choice and privacy.",
    sections: [
      {
        heading: "Hours: when you can actually go",
        paras: [
          // TODO(confirm): typical closing time of Aerocity hotel spas (kept deliberately general here).
          "Hotel spas generally keep evening hours, but many international flights reach Delhi late at night or before dawn, exactly when a body coming off a long-haul flight needs a massage most. Weekend nights fill first, so message a few hours ahead.",
        ],
      },
      {
        heading: "Choice and privacy",
        paras: [
          "At a dedicated day spa you choose the technique (Russian, Swedish, deep tissue, Thai, Balinese, aromatherapy or hot stone) and are matched with a therapist who works in it. Wherever you book, insist on the basics: a closed private room, fresh linen, clean towels, a shower, and a therapist who asks about injuries before starting.",
          "If you would rather not leave your hotel, our [hotel & home spa service](/contact/) brings the same standard to your room.",
        ],
      },
      {
        heading: "Timing a massage around a flight",
        paras: [
          "With under two hours to spare, choose a 45–60 minute head, neck & shoulder or full body session and skip the steam. With three to four hours, a 90-minute massage plus a shower is comfortable. Always give us your departure time when you book; we plan backwards from it.",
        ],
      },
    ],
    takeaways: [
      "Our spa in Aerocity is open 24 hours, with no night surcharge.",
      "Choose by technique: Russian or deep tissue for stiffness, Swedish or aromatherapy for sleep.",
      "Insist on a private room, fresh linen and a shower, wherever you book.",
      "Share your flight time so the session ends with time to spare.",
    ],
  },

  faqs: [
    {
      q: "Is there a spa in Aerocity open 24 hours?",
      a: `Yes. The Russian Spa Center at ${ASSET}, Aerocity is open 24 hours a day, 7 days a week, including public holidays, so it suits late arrivals and early departures alike.`,
    },
    {
      q: "Where exactly is The Russian Spa Center?",
      a: `We are at ${ADDRESS_ONE_LINE}, inside the Aerocity hospitality district: a five-minute walk from Aerocity metro and about 10 minutes by road from IGI Terminal 3.`,
    },
    {
      q: "What is the price of a body massage in Aerocity?",
      a: `${PRICE_SUMMARY} Hotel room visits and longer sessions are quoted on WhatsApp.`,
    },
    {
      q: "Can a therapist come to my Aerocity hotel room?",
      a: "Yes, where your hotel allows visiting therapists. We send a certified therapist with a professional massage table, fresh linen and oils. Send your hotel name and preferred time on WhatsApp to confirm availability.",
    },
    {
      q: "Which massage is best after a long flight?",
      a: "A full body or Russian massage focused on the hips, lower back and calves, where hours of sitting cause stiffness and swelling. Add steam beforehand if you have time, and drink plenty of water afterwards.",
    },
    {
      q: "Can I book a couple massage in Aerocity?",
      a: "Yes. Couple massage takes place in a private double room with two therapists working side by side, and each guest chooses their own massage and pressure. Book a few hours ahead for weekend nights.",
    },
  ],

  geo: { lat: 28.5509, lng: 77.1215 },
  areaServedName: "Aerocity, New Delhi",
  containedIn: "New Delhi",
};
