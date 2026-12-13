import type { LocationContent } from "../lib/location";
import { PRICE_SUMMARY } from "../lib/services";
import { ADDRESS_SHORT } from "../lib/site";

/**
 * Gurgaon (Gurugram): up NH-48. Angle: corporate desk bodies and
 * gym-trained bodies, and a spa that is open after Gurgaon's late finishes.
 * Slug uses "gurgaon" — the spelling people search far more often — while
 * the copy uses both names. Replaces the old
 * /russian-spa-in-gurgaon-spa-in-aerocity/ page (301-redirected here).
 * The spa is not in Gurgaon; the copy says so plainly.
 *
 * Primary keyword: "spa in gurgaon".
 *
 * TODO(confirm) before publishing — not in app/lib/site.ts:
 * - "20–25 min from Cyber City" and every row of `nearby`
 * - home visits are offered in Gurugram
 */
export const GURGAON: LocationContent = {
  path: "/spa-in-gurgaon/",
  areaName: "Gurgaon",
  breadcrumb: "Spa in Gurgaon",

  seo: {
    title: "Spa in Gurgaon | Late-Night Body Massage & Home Spa",
    description:
      "Spa in Gurgaon guests drive to after hours: deep tissue, Russian and full body massage straight up NH-48, open 24x7. Home spa in Gurugram on request.",
    ogTitle: "Spa in Gurgaon (Gurugram) — Body Massage & Russian Spa, Open 24 Hours",
    ogDescription:
      "A straight drive up NH-48 from Cyber City: recovery massage for desk-bound and gym-trained bodies, open long after Gurgaon closes.",
    keywords: [
      "spa in gurgaon",
      "spa in gurugram",
      "body massage in gurgaon",
      "russian spa in gurgaon",
      "spa near cyber city",
      "home spa in gurgaon",
    ],
  },

  hero: {
    eyebrow: "Straight up NH-48 from Gurugram · Open 24×7",
    h1Lead: "Spa in",
    h1Highlight: "Gurgaon",
    h1Tail: " (Gurugram): Late-Night Massage & Home Visits",
    lead: [
      "Searching for a spa in Gurgaon that is still open after a late finish? The Russian Spa Center is a straight drive up NH-48 in Aerocity — private rooms, certified therapists and the full massage menu at any hour. Prefer to stay in Gurugram? Ask about a home visit.",
    ],
    image: "body-massage-for-men",
    imageAlt: "Therapist kneading a man's shoulders — recovery massage for Gurgaon professionals",
    facts: [
      { value: "20–25 min", label: "From Cyber City" }, // TODO(confirm)
      { value: "24×7", label: "After any late finish" },
      { value: "Deep", label: "Tissue & sports focus" },
      { value: "Home", label: "Visits in Gurugram" }, // TODO(confirm)
    ],
  },

  quickAnswer: {
    q: "Where can I get a body massage near Gurgaon late at night?",
    a: "The Russian Spa Center in Aerocity is open 24 hours, about 20–25 minutes from Cyber City via NH-48 outside peak traffic. It offers deep tissue, Russian, Thai and full body massage in private rooms at the same rate at any hour, with home visits in Gurugram on request.",
  },

  intro: {
    eyebrow: "Spa in Gurgaon",
    title: "The spa Gurgaon drives to after hours",
    paras: [
      "Gurgaon's working day rarely ends at six. Calls with other time zones run late, gyms stay busy into the night, and by the time many professionals are free, the hour for a massage seems to have passed.",
      "It hasn't. We are in Aerocity — straight up NH-48 from Gurugram, past Shiv Murti and [Mahipalpur](/). Late at night the drive is usually quick and the spa quiet: a private room, fresh linen, a shower and a therapist who asks where it hurts before starting. Rates are on our [price list](/#pricing).",
    ],
  },

  highlightsTitle: "Why Gurgaon books with us",
  highlights: [
    {
      icon: "moon",
      title: "Open long after Gurgaon closes",
      desc: "Book at 11 PM, 1 AM or 5 AM — same therapists, same rate, no night surcharge.",
    },
    {
      icon: "dumbbell",
      title: "Recovery-focused therapists",
      desc: "Deep tissue, Russian and Thai for desk posture, lifting and running.",
    },
    {
      icon: "route",
      title: "One straight drive on NH-48",
      desc: "No turns through the city: up the highway and off at Aerocity.",
    },
    {
      icon: "home",
      title: "Home spa in Gurugram",
      desc: "A therapist comes to your apartment with a table, linen and oils. WhatsApp your sector to check.",
    },
  ],

  bodyMassage: {
    eyebrow: "Body massage in Gurgaon",
    title: "Body massage for desk-bound and gym-trained bodies",
    paras: [
      "Most body massage requests from Gurgaon fall into two groups. The desk body has rounded shoulders, a stiff neck and a tight lower back from hours in a chair. The gym body has sore legs and tight hips and shoulders from lifting, running or weekend sport.",
      "For the desk body, deep tissue or a head, neck & shoulder session works into the knots across the upper back. For the gym body, Russian massage speeds recovery, and Thai adds assisted stretching for hips and hamstrings.",
    ],
    points: [
      { title: "For the desk body", text: "Deep tissue or head, neck & shoulder massage for screen posture." },
      { title: "For the gym body", text: "Russian massage for recovery, or Thai for assisted stretching." },
      { title: "For a real switch-off", text: "Full body or aromatherapy at light-to-medium pressure." },
      { title: "For two", text: "Couple massage in a private double room — an easy weekend plan." },
    ],
  },

  treatmentsTitle: "Massage treatments Gurgaon guests book most",
  treatmentsIntro: "Available at our Aerocity spa — and as a home visit in Gurugram for most treatments.",
  treatments: [
    { id: "deep-tissue", note: "The Gurgaon favourite: slow, firm pressure into the upper back, neck and lower back." },
    { id: "russian", note: "Brisk kneading and friction — ideal after heavy training or a long run." },
    { id: "thai", note: "Clothed and oil-free with assisted stretches. You leave more mobile, not sleepy." },
    { id: "full-body", note: "A complete warm-oil massage at your chosen pressure — the all-round reset after a long week." },
    { id: "head-shoulder", note: "Thirty to forty-five minutes for screen fatigue and tension headaches." },
    { id: "hotel-home", note: "Home spa in Gurugram: a certified therapist arrives with a table, fresh linen and oils." },
  ],

  russianSpa: {
    eyebrow: "Russian spa near Gurgaon",
    title: "Looking for a Russian spa in Gurgaon?",
    paras: [
      "A genuine Russian spa is defined by its massage: firm stroking, kneading, friction, percussion and vibration in a deliberate order, aimed at circulation and muscle recovery. Warmth helps — heated muscle releases with less pressure. For runners, cyclists and gym regulars it is often a better fit than a soft relaxation massage.",
      "Mention a preference for a Russian therapist when you book and we will confirm who is available. Coming in off the highway? Directions are on our [Spa in Aerocity](/spa-in-aerocity/) page.",
    ],
    image: "choose-sore-muscles",
    imageAlt: "Therapist placing a heated stone on a guest's back to warm the muscles — recovery massage near Gurgaon",
  },

  nearby: {
    title: "Travel times from Gurgaon (Gurugram)",
    intro: `Approximate times by road to ${ADDRESS_SHORT} via NH-48. Evenings between 6 and 9 PM take longer.`,
    // TODO(confirm): every row below.
    rows: [
      { place: "Ambience Mall / NH-48 border", time: "12–15 min", note: "Straight up NH-48" },
      { place: "Udyog Vihar", time: "15–20 min", note: "Via NH-48" },
      { place: "DLF Cyber City", time: "20–25 min", note: "Via NH-48, past Shiv Murti" },
      { place: "IFFCO Chowk / MG Road", time: "25–30 min", note: "Via NH-48" },
      { place: "Golf Course Road", time: "30–35 min", note: "Quicker late at night" },
      { place: "Sohna Road", time: "35–45 min", note: "A home visit may be easier" },
    ],
  },

  gettingHere: [
    {
      icon: "car",
      title: "Drive up NH-48",
      desc: "Head towards Delhi on NH-48, take the Aerocity exit after Mahipalpur and ask for Block-Asset No. 6.",
    },
    {
      icon: "metro",
      title: "Why most guests drive",
      desc: "There is no direct metro from Gurgaon to Aerocity, so most guests drive or take a cab.",
    },
    {
      icon: "home",
      title: "Home spa in Gurugram",
      desc: "Book a home visit and a therapist comes to your apartment. WhatsApp your sector to check availability.",
    },
  ],

  guide: {
    eyebrow: "Gurgaon spa guide",
    title: "Deep tissue, Russian or Thai? Choosing a massage for a Gurgaon week",
    standfirst:
      "Most people searching for a spa in Gurgaon arrive with one of two problems: too much sitting or too much training. The right massage depends on which.",
    sections: [
      {
        heading: "If you sit all day",
        paras: [
          "Hours at a desk shorten the chest and hip muscles and overload the upper back and neck. Deep tissue massage is the most effective fix. Expect to feel a little tender the next day; drink water and the stiffness eases quickly.",
        ],
      },
      {
        heading: "If you train hard",
        paras: [
          "After heavy lifting or long runs, Russian massage lifts circulation and helps tired muscles recover, while Thai adds assisted stretches for hips, hamstrings and shoulders. Leave a day between a hard session and a deep massage if you can.",
        ],
      },
      {
        heading: "Drive in or book a home visit?",
        paras: [
          "Drive in for the full setting: a quiet private room, a shower and, where available, steam before the massage. Book a home visit when the day has been too long for another drive. The therapist, technique and pressure are the same either way.",
        ],
      },
    ],
    takeaways: [
      "Desk body: deep tissue or head, neck & shoulder massage.",
      "Gym body: Russian massage for recovery, Thai for mobility.",
      "Open 24 hours, a straight drive up NH-48 — or a home visit in Gurugram.",
    ],
  },

  faqs: [
    {
      q: "How far is The Russian Spa Center from Gurgaon?",
      a: "About 12–15 minutes from the Ambience Mall end of NH-48, 20–25 minutes from Cyber City and 30–35 minutes from Golf Course Road outside peak hours.",
    },
    {
      q: "Is there a spa in Gurgaon open 24 hours?",
      a: "Our spa is in Aerocity, about 20–25 minutes from Cyber City via NH-48, and it is open 24 hours a day, 7 days a week, at the same rate as daytime.",
    },
    {
      q: "What is the price of a body massage for Gurgaon guests?",
      a: `${PRICE_SUMMARY} Home visits in Gurugram are quoted on WhatsApp based on your sector.`,
    },
    {
      q: "Do you offer home spa service in Gurugram?",
      a: "Yes, subject to availability. A certified therapist visits with a professional massage table, fresh linen and oils. Send your sector and preferred time on WhatsApp.",
    },
    {
      q: "Which massage is best for desk workers?",
      a: "Deep tissue massage, because it releases the tight muscles across the upper back, neck and lower back that long hours of sitting create. A head, neck & shoulder session is a shorter alternative.",
    },
    {
      q: "Is there a Russian spa in Gurgaon?",
      a: "Our spa is in Aerocity, a straight drive up NH-48 from Gurugram, and offers genuine Russian massage 24 hours a day. Mention a therapist preference when you book.",
    },
  ],

  geo: { lat: 28.4595, lng: 77.0266 },
  areaServedName: "Gurugram, Haryana",
  containedIn: "Gurugram",
};
