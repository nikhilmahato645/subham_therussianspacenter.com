import type { LocationContent } from "../lib/location";
import { PRICE_SUMMARY } from "../lib/services";
import { ADDRESS_SHORT } from "../lib/site";

/**
 * Uttam Nagar: a busy West Delhi neighbourhood on the Blue Line. Angle: the
 * trip is longer than from Dwarka, so the page is about planning it — metro
 * when timing matters, cab late at night, home visit when the trip is too
 * much. The spa is not in Uttam Nagar; the copy says so plainly.
 *
 * Primary keyword: "spa in uttam nagar".
 *
 * TODO(confirm) before publishing — not in the brief or app/lib/site.ts:
 * - every journey time in `nearby` and the FAQ
 * - the road route via Pankha Road and Palam
 * - home visits are offered in Uttam Nagar
 */
export const UTTAM_NAGAR: LocationContent = {
  path: "/spa-in-uttam-nagar/",
  areaName: "Uttam Nagar",
  breadcrumb: "Spa in Uttam Nagar",

  seo: {
    title: "Spa in Uttam Nagar | Body Massage One Metro Change Away",
    description:
      "Spa in Uttam Nagar? Our 24x7 spa is one metro change away in Aerocity: body massage in Uttam Nagar homes on request, or private rooms. Book on WhatsApp.",
    ogTitle: "Spa in Uttam Nagar — Private Rooms One Metro Change Away, Open 24 Hours",
    ogDescription:
      "Blue Line to Dwarka Sector 21, two Airport Express stops to Aerocity: full body, deep tissue and Thai massage in private rooms, open around the clock.",
    keywords: [
      "spa in uttam nagar",
      "body massage in uttam nagar",
      "massage near uttam nagar",
      "spa near uttam nagar metro",
      "home spa in uttam nagar",
      "spa in west delhi",
    ],
  },

  hero: {
    eyebrow: "Blue Line + Airport Express · Open 24×7",
    h1Lead: "Spa in",
    h1Highlight: "Uttam Nagar",
    h1Tail: ": Body Massage One Metro Change Away",
    lead: [
      "Searching for a spa in Uttam Nagar that is open after the shops shut? The Russian Spa Center is one metro change away in Aerocity: ride the Blue Line to Dwarka Sector 21, switch to the Airport Express for two stops, and walk five minutes to a private room.",
    ],
    image: "foot-massage-uttam-nagar",
    imageAlt: "Therapist massaging the sole of a guest's foot — body massage for Uttam Nagar guests",
    facts: [
      { value: "1 change", label: "Blue Line → Airport Express" },
      { value: "24×7", label: "Open every day" },
      { value: "Private", label: "Single & couple rooms" },
      { value: "Home", label: "Visits on request" }, // TODO(confirm)
    ],
  },

  quickAnswer: {
    q: "How do I get to a good spa from Uttam Nagar?",
    a: "Take the Blue Line from Uttam Nagar East or West to Dwarka Sector 21, change to the Airport Express for two stops to Aerocity, and walk five minutes to The Russian Spa Center. It is open 24 hours, with full body, deep tissue, Thai and couple massage in private rooms.",
  },

  intro: {
    eyebrow: "Spa in Uttam Nagar",
    title: "A proper spa for West Delhi, a predictable ride away",
    paras: [
      "Uttam Nagar is one of West Delhi's busiest neighbourhoods: markets along Najafgarh Road, crowded lanes and working days that often run late. When the shutters finally come down, the last thing anyone wants is a spa that closed hours ago.",
      "We never close, and the metro makes the trip predictable while trains are running: the Blue Line takes you to [Dwarka](/spa-in-dwarka/) Sector 21, where the Airport Express runs two stops to Aerocity. Late at night, a cab via Palam is simpler.",
      "Inside: a closed private room, fresh linen, a shower and a therapist who asks about pressure before starting, at the rates on our [price list](/#pricing). The spa sits beside [Mahipalpur](/), close to IGI Airport.",
    ],
  },

  highlightsTitle: "Why Uttam Nagar books with us",
  highlights: [
    {
      icon: "metro",
      title: "One change on the metro",
      desc: "Blue Line to Dwarka Sector 21, then two Airport Express stops to Aerocity.",
    },
    {
      icon: "moon",
      title: "Open after the shops close",
      desc: "Book late in the evening or after midnight, at the same rate.",
    },
    {
      icon: "home",
      title: "Home visits on request",
      desc: "Ask on WhatsApp whether a therapist can come to your block.",
    },
    {
      icon: "users",
      title: "Gentle options for parents",
      desc: "Light-pressure Swedish or aromatherapy, with regular check-ins.",
    },
  ],

  bodyMassage: {
    eyebrow: "Body massage in Uttam Nagar",
    title: "Body massage in Uttam Nagar: at our spa or at home",
    paras: [
      "Long hours standing at a counter, carrying stock or commuting across West Delhi leave the same marks: tired legs and feet, a stiff lower back and tight shoulders. A body massage in Uttam Nagar homes or at our spa targets exactly those.",
      "Full body massage is the all-round choice. Deep tissue works into stubborn knots, Thai stretches the body with no oil, and a session with extra time on the feet helps after a day spent standing. Sessions run 60, 90 or 120 minutes.",
    ],
    points: [
      { title: "After a day on your feet", text: "Full body massage with extra time on legs and feet." },
      { title: "For a stiff back", text: "Deep tissue at firm, steady pressure." },
      { title: "Without oil", text: "Thai massage, fully clothed, with assisted stretches." },
      { title: "For parents", text: "Gentle Swedish at light pressure, at home where available." },
    ],
  },

  treatmentsTitle: "Massage treatments for Uttam Nagar guests",
  treatmentsIntro: "Available at our Aerocity spa — and most as a home visit on request, if you need a spa in Uttam Nagar itself.",
  treatments: [
    { id: "full-body", note: "Head-to-toe warm-oil massage — ask for extra time on the legs and feet after a long day standing." },
    { id: "deep-tissue", note: "Slow, firm pressure for a lower back and shoulders that carry the day's work." },
    { id: "thai", note: "No oil and fully clothed, with stretches that loosen hips and hamstrings." },
    { id: "swedish", note: "Gentle, flowing strokes — the right choice for parents and first-time guests." },
    { id: "head-shoulder", note: "A shorter 30–45 minute session for a tight neck and tension headaches." },
    { id: "hotel-home", note: "A therapist visits with a table, fresh linen and oils, if one is available for your block." },
  ],

  russianSpa: {
    eyebrow: "Russian spa near Uttam Nagar",
    title: "Looking for a Russian spa near Uttam Nagar?",
    paras: [
      "Russian massage is a structured technique of stroking, kneading, friction, percussion and vibration, developed in Russian sports and clinical practice. It is firm and brisk — good for circulation, and for legs that carry you through a long working day.",
      "Our Russian and Indian therapists each work in the technique they know best. Tell us your preference when booking and we will confirm who is available.",
    ],
    image: "hero-relaxing-spa-delhi",
    imageAlt: "Guest resting on a massage table in soft candlelight — Russian spa near Uttam Nagar",
  },

  nearby: {
    title: "Getting to the spa from Uttam Nagar",
    intro: `Approximate door-to-door times to ${ADDRESS_SHORT}. Road times vary with traffic on Najafgarh Road and Pankha Road.`,
    // TODO(confirm): every row below.
    rows: [
      { place: "Uttam Nagar West (metro)", time: "40–50 min", note: "Blue Line to Dwarka Sector 21, then 2 Airport Express stops" },
      { place: "Uttam Nagar East (metro)", time: "45–55 min", note: "One extra Blue Line stop" },
      { place: "Dwarka Mor (metro)", time: "35–45 min", note: "Same route, fewer stops" },
      { place: "Uttam Nagar by car or cab", time: "30–45 min", note: "Via Pankha Road and Palam; quicker late at night" },
      { place: "Janakpuri", time: "25–30 min", note: "By road via Palam" },
    ],
  },

  gettingHere: [
    {
      icon: "metro",
      title: "By metro",
      desc: "Blue Line towards Dwarka Sector 21, change to the Airport Express, get off at Aerocity and walk five minutes.",
    },
    {
      icon: "car",
      title: "By car or cab",
      desc: "Head south via Pankha Road towards Palam and NH-48, then follow signs to Aerocity and ask for Block-Asset No. 6.",
    },
    {
      icon: "home",
      title: "Home visit",
      desc: "Send your block and preferred time on WhatsApp to check whether a therapist can come to you.",
    },
  ],

  guide: {
    eyebrow: "Uttam Nagar spa guide",
    title: "Metro, cab or home visit? Planning a massage from Uttam Nagar",
    standfirst: "If you are looking for a spa in Uttam Nagar, the trip to Aerocity is longer than from Dwarka, so it pays to plan it. Here is how to choose.",
    sections: [
      {
        heading: "Take the metro when timing matters",
        paras: [
          "Road times from West Delhi swing widely with traffic; the metro does not. The Blue Line to Dwarka Sector 21 and two Airport Express stops give you a journey time you can plan a booking around. Check last-train times before a late session.",
        ],
      },
      {
        heading: "Take a cab late at night",
        paras: [
          "After the evening rush, the roads via Palam clear and a cab is usually the quickest, most comfortable option — especially after a massage, when you would rather not change trains.",
        ],
      },
      {
        heading: "Book a home visit when the trip is too much",
        paras: [
          "On a weeknight, or when booking for a parent, a home visit saves the journey. Clear space for a massage table, roughly two metres by one; the therapist brings the table, linen and oils. Visits depend on availability, so message ahead.",
        ],
      },
    ],
    takeaways: [
      "Looking for a spa in Uttam Nagar after hours? Blue Line to Dwarka Sector 21, then two Airport Express stops.",
      "Take a cab late at night; ask about a home visit on busy weeknights.",
      "For tired legs and back, book a full body or deep tissue massage.",
    ],
  },

  faqs: [
    {
      q: "How do I reach the spa from Uttam Nagar by metro?",
      a: "Take the Blue Line from Uttam Nagar East or West to Dwarka Sector 21, change to the Airport Express, ride two stops to Aerocity and walk five minutes to Block-Asset No. 6.",
    },
    {
      q: "Is there a spa in Uttam Nagar open late at night?",
      a: "The nearest 24-hour option is The Russian Spa Center in Aerocity, open every day with the same rates at every hour. From Uttam Nagar it is one metro change away, or a cab ride via Palam.",
    },
    {
      q: "What is the price of a body massage for Uttam Nagar guests?",
      a: `${PRICE_SUMMARY} Home visits are quoted on WhatsApp.`,
    },
    {
      q: "Do you offer home spa service in Uttam Nagar?",
      a: "Home visits depend on therapist availability. Send your block and preferred time on WhatsApp and we will confirm whether a therapist can come to you.",
    },
    {
      q: "Which massage is best after standing all day?",
      a: "A full body massage with extra time on the legs and feet, or deep tissue if your lower back is stiff. Drink water afterwards and keep your feet up for a while.",
    },
    {
      q: "Is massage suitable for older family members?",
      a: "Usually, yes. A gentle Swedish or aromatherapy massage at light pressure suits most older guests. Mention any medical conditions or medication when booking, and check with a doctor if unsure.",
    },
  ],

  geo: { lat: 28.6219, lng: 77.0557 },
  areaServedName: "Uttam Nagar, New Delhi",
  containedIn: "New Delhi",
};
