import type { LocationContent } from "../lib/location";
import { PRICE_INCLUDES, PRICE_SUMMARY } from "../lib/services";
import { ADDRESS_SHORT } from "../lib/site";

/**
 * Vasant Kunj: the South Delhi neighbourhood on the airport side of
 * Mahipalpur. Angle: residents and families for whom Aerocity is a short
 * drive — a late-evening or weekend spa visit without crossing the city.
 * The spa is not in Vasant Kunj; the copy says so plainly.
 *
 * Primary keyword: "spa in vasant kunj".
 *
 * TODO(confirm) before publishing — not in the brief or app/lib/site.ts:
 * - "12–15 min via Mahipalpur" and every row of `nearby`
 * - home visits are offered in Vasant Kunj
 * - "no direct metro from Vasant Kunj to Aerocity" (true today; recheck if a
 *   new metro line opens)
 */
const INCLUDES = PRICE_INCLUDES.slice(0, 4).join(", ").toLowerCase();

export const VASANT_KUNJ: LocationContent = {
  path: "/spa-in-vasant-kunj/",
  areaName: "Vasant Kunj",
  breadcrumb: "Spa in Vasant Kunj",

  seo: {
    title: "Spa in Vasant Kunj | Body Massage a Short Drive Away",
    description:
      "Spa in Vasant Kunj residents use, a short drive via Mahipalpur: body massage near Vasant Kunj, Russian and couple massage in private rooms. Open 24x7.",
    ogTitle: "Spa in Vasant Kunj — Private Rooms a Short Drive Away, Open 24 Hours",
    ogDescription:
      "Full body, deep tissue, Russian and couple massage in private rooms, a short drive from Vasant Kunj via Mahipalpur. Open around the clock.",
    keywords: [
      "spa in vasant kunj",
      "body massage in vasant kunj",
      "massage near vasant kunj",
      "russian spa near vasant kunj",
      "home spa in vasant kunj",
      "24 hour spa near vasant kunj",
    ],
  },

  hero: {
    eyebrow: "A short drive via Mahipalpur · Open 24×7",
    h1Lead: "Spa in",
    h1Highlight: "Vasant Kunj",
    h1Tail: ": Body Massage a Short Drive Away",
    lead: [
      "Looking for a spa in Vasant Kunj that is open when you are actually free? The Russian Spa Center is a short drive away in Aerocity, just past Mahipalpur — private rooms, certified therapists and the full massage menu, around the clock.",
    ],
    image: "spa-stones-vasant-kunj",
    imageAlt: "Black spa stones, white orchids and rolled towels — massage near Vasant Kunj",
    facts: [
      { value: "12–15 min", label: "By road via Mahipalpur" }, // TODO(confirm)
      { value: "24×7", label: "Open every day" },
      { value: "Private", label: "Single & couple rooms" },
      { value: "Home", label: "Visits on request" }, // TODO(confirm)
    ],
  },

  quickAnswer: {
    q: "Is there a good spa in Vasant Kunj open late?",
    a: "The closest 24-hour option is The Russian Spa Center in Aerocity, a short drive from Vasant Kunj via Mahipalpur, about 12–15 minutes outside peak hours. It is open 24 hours and offers full body, Russian, Swedish, deep tissue, Thai and couple massage in private rooms, with home visits on request.",
  },

  intro: {
    eyebrow: "Spa in Vasant Kunj",
    title: "A calm spa on Vasant Kunj's doorstep",
    paras: [
      "Vasant Kunj sits on the airport side of South Delhi, between the malls along Nelson Mandela Marg and the road down to [Mahipalpur](/). That position puts Aerocity within easy reach: once you are past Mahipalpur, you are almost at our door.",
      `Inside, it is quiet. Every session includes ${INCLUDES}, and a therapist who asks about pressure, injuries and problem areas before starting. Rates are the same at every hour and listed on our [price list](/#pricing). Coming from further into the city? See [Spa in Delhi](/spa-in-delhi/).`,
    ],
  },

  highlightsTitle: "Why Vasant Kunj books with us",
  highlights: [
    {
      icon: "route",
      title: "A short drive, not a trip across town",
      desc: "Via Mahipalpur, Vasant Kunj to Aerocity is a quick run outside the evening peak.",
    },
    {
      icon: "moon",
      title: "Open after dinner and a film",
      desc: "Book a late-evening or post-midnight slot, with no night surcharge.",
    },
    {
      icon: "users",
      title: "Easy for families",
      desc: "Gentle options for parents and older guests, and couple sessions for two.",
    },
    {
      icon: "home",
      title: "Home visits on request",
      desc: "Prefer to stay in? Ask on WhatsApp whether a therapist can come to your sector.",
    },
  ],

  bodyMassage: {
    eyebrow: "Body massage near Vasant Kunj",
    title: "Body massage for Vasant Kunj: three common reasons to book",
    paras: [
      "Guests who come to us looking for a spa in Vasant Kunj tend to book a body massage for one of three reasons: shoulders and a lower back stiff from long days at a desk or behind the wheel, legs tired after a weekend on your feet, or simply an evening of quiet that a busy home does not allow.",
      "A full body massage covers everything from scalp to feet with warm oil at your chosen pressure. Deep tissue goes further into stubborn knots; Swedish and aromatherapy stay gentle; Thai uses stretches with no oil. Sessions run 60, 90 or 120 minutes.",
    ],
    points: [
      { title: "Desk and driving stiffness", text: "Deep tissue or head, neck & shoulder massage." },
      { title: "Tired legs after a busy weekend", text: "Full body massage with extra time on calves and feet." },
      { title: "A quiet evening for yourself", text: "Swedish or aromatherapy at light-to-medium pressure." },
      { title: "Time together", text: "Couple massage in a private double room, side by side." },
    ],
  },

  treatmentsTitle: "Massage treatments for Vasant Kunj guests",
  treatmentsIntro: "The full menu is available at our Aerocity spa, a short drive from Vasant Kunj.",
  treatments: [
    { id: "full-body", note: "The all-round choice: warm oil from scalp to feet, at the pressure you ask for." },
    { id: "deep-tissue", note: "Slow, firm work on the knots that long days at a desk or in traffic leave behind." },
    { id: "swedish", note: "Long, gentle strokes — the right start for parents and first-time spa guests." },
    { id: "aromatherapy", note: "Essential oils chosen for your mood, worked slowly. A good late-evening booking." },
    { id: "hot-stone", note: "Heated basalt stones loosen tight muscle, especially welcome on cold winter nights." },
    { id: "couple", note: "Two therapists in a private double room — an easy evening out from Vasant Kunj." },
  ],

  russianSpa: {
    eyebrow: "Russian spa near Vasant Kunj",
    title: "A Russian spa near Vasant Kunj: what to expect",
    paras: [
      "Russian massage is a classical technique: stroking, kneading, friction, percussion and vibration in a set sequence that warms the muscles and lifts circulation. It is firmer and more energising than Swedish massage, and a good choice when you want to leave feeling lighter rather than sleepy.",
      "Our Russian and Indian therapists each specialise in the techniques they are trained in. Say what you are looking for when you book and we will confirm who is available that day.",
    ],
    image: "choose-back-pain",
    imageAlt: "Therapist's hands pressing into a guest's upper back during a Russian massage near Vasant Kunj",
  },

  nearby: {
    title: "How long from your part of Vasant Kunj?",
    intro: `Approximate times by road to ${ADDRESS_SHORT}. Evenings between 6 and 9 PM take longer.`,
    // TODO(confirm): every row below.
    rows: [
      { place: "Vasant Kunj sectors", time: "12–20 min", note: "Depends on your pocket; via Mahipalpur" },
      { place: "Malls on Nelson Mandela Marg", time: "15–20 min", note: "Via Mahipalpur and NH-48" },
      { place: "Mahipalpur", time: "5–10 min", note: "Next door to Aerocity" },
      { place: "Vasant Vihar", time: "15–20 min", note: "Via Nelson Mandela Marg" },
    ],
  },

  gettingHere: [
    {
      icon: "car",
      title: "By car or cab",
      desc: "Head towards Mahipalpur and NH-48, take the Aerocity exit and ask for Block-Asset No. 6.",
    },
    {
      icon: "metro",
      title: "Why most guests drive",
      desc: "There is no direct metro from Vasant Kunj to Aerocity, so a cab or your own car is quickest.",
    },
    {
      icon: "home",
      title: "Home visit",
      desc: "Ask on WhatsApp whether a therapist can come to your sector with a table, linen and oils.",
    },
  ],

  guide: {
    eyebrow: "Vasant Kunj spa guide",
    title: "Planning a spa evening from Vasant Kunj",
    standfirst: "For most people looking for a spa in Vasant Kunj, the short drive is the easy part. Here is how to plan the rest.",
    sections: [
      {
        heading: "Pick a time that avoids the traffic",
        paras: [
          "Evenings between 6 and 9 PM are the slowest on the roads towards Mahipalpur. A slot after 9 PM, or a weekend morning, usually means a quicker drive and a quieter spa. We are open around the clock, so you are never racing a closing time.",
        ],
      },
      {
        heading: "Choose the massage, not just the spa",
        paras: [
          "Deep tissue for persistent back and shoulder knots, Swedish or aromatherapy for stress and sleep, Thai for stiffness without oil, Russian when you want to feel energised. Unsure? Book a full body massage and describe what feels tight.",
        ],
      },
      {
        heading: "Booking for a parent or a couple",
        paras: [
          "For older guests, start with 60 minutes of gentle Swedish or aromatherapy, and mention any medical conditions or medication when booking. Couples get a private double room with two therapists working side by side.",
        ],
      },
    ],
    takeaways: [
      "Aerocity is a short drive from Vasant Kunj via Mahipalpur.",
      "Book after 9 PM or on a weekend morning for the quickest drive.",
      "Share any medical conditions when booking so the therapist can adapt the session.",
    ],
  },

  faqs: [
    {
      q: "How far is the spa from Vasant Kunj?",
      a: "About 12–15 minutes by road from most of Vasant Kunj via Mahipalpur, outside the evening peak between 6 and 9 PM.",
    },
    {
      q: "Is there a spa in Vasant Kunj open 24 hours?",
      a: "Our spa is in Aerocity, a short drive from Vasant Kunj via Mahipalpur, and it is open 24 hours a day, 7 days a week, with the same rates at every hour.",
    },
    {
      q: "What is the price of a body massage for Vasant Kunj guests?",
      a: `${PRICE_SUMMARY} Home visits are quoted on WhatsApp.`,
    },
    {
      q: "Do you offer home spa service in Vasant Kunj?",
      a: "Home visits depend on therapist availability. Send your sector and preferred time on WhatsApp and we will confirm whether a therapist can come to you.",
    },
    {
      q: "Can we book a couple massage from Vasant Kunj?",
      a: "Yes. Couple massage takes place at our Aerocity spa in a private double room with two therapists, and each guest chooses their own style and pressure.",
    },
    {
      q: "Do I need to bring anything?",
      a: "No. Fresh linen, towels and oils are provided, and there is a shower before or after your massage.",
    },
  ],

  geo: { lat: 28.5245, lng: 77.1585 },
  areaServedName: "Vasant Kunj, New Delhi",
  containedIn: "New Delhi",
};
