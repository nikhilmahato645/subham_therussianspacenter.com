import type { LocationContent } from "../lib/location";
import { PRICE_SUMMARY } from "../lib/services";
import { ADDRESS } from "../lib/site";

/** "Block-Asset No. 6": the short form of the street address, read from site.ts. */
const ASSET = ADDRESS.street.split(",")[0];

/**
 * Gurgaon (Gurugram): up NH-48 from the spa. Primary keyword: "spa in
 * gurgaon"; "spa in gurugram" is the main secondary. The premises is in
 * Aerocity, so the copy never claims a Gurgaon address: home spa in
 * Gurugram, or the 24-hour spa a straight drive away. Slug uses "gurgaon",
 * the spelling people search more often. Replaces the old
 * /russian-spa-in-gurgaon-spa-in-aerocity/ page (301-redirected here).
 */
export const GURGAON: LocationContent = {
  path: "/spa-in-gurgaon/",
  areaName: "Gurgaon",
  breadcrumb: "Spa in Gurgaon",

  seo: {
    title: "Spa in Gurgaon | Body Massage & Home Spa in Gurugram, 24x7",
    description:
      "Need a spa in Gurgaon after hours? Book home spa in Gurugram, or drive up NH-48 to our 24x7 spa for deep tissue and Russian massage in private rooms.",
    ogTitle: "Spa in Gurgaon (Gurugram) — Body Massage & Home Spa, Open 24 Hours",
    ogDescription:
      "A straight drive up NH-48 from Cyber City: recovery massage for desk-bound and gym-trained bodies, open long after Gurgaon closes. Home spa in Gurugram too.",
    keywords: [
      "spa in gurgaon",
      "best spa in gurgaon",
      "spa in gurugram",
      "body massage in gurgaon",
      "home spa in gurgaon",
      "russian spa in gurgaon",
      "24 hour spa near gurgaon",
      "spa near cyber city",
    ],
  },

  hero: {
    eyebrow: "20–25 min from Cyber City via NH-48 · Open 24×7",
    h1Lead: "",
    h1Highlight: "Spa in Gurgaon",
    h1Tail: ": Home Spa in Gurugram & a 24-Hour Spa Up NH-48",
    lead: [
      "Gurgaon works late, trains hard and sits for hours in between. If you need a spa in Gurgaon that is still open after a late finish, The Russian Spa Center is a straight drive up NH-48 from Cyber City, with private rooms and certified therapists around the clock.",
      "Prefer to stay put? Book a home visit and a therapist comes to your apartment with a table, linen and oils.",
    ],
    image: "body-massage-for-men",
    imageAlt: "Therapist using firm forearm pressure on a guest's upper back during a deep tissue massage, for Gurgaon guests",
    facts: [
      // TODO(confirm): drive time from Cyber City.
      { value: "20–25 min", label: "From Cyber City" },
      { value: "24×7", label: "After any late finish" },
      { value: "Deep", label: "Tissue & sports focus" },
      { value: "Home", label: "Spa in Gurugram" },
    ],
  },

  quickAnswer: {
    q: "Where can I get a late-night body massage near Gurgaon?",
    a: "The Russian Spa Center is a 24-hour day spa about 20–25 minutes from Cyber City via NH-48. It offers deep tissue, Russian, Thai and full body massage in private rooms with certified therapists, at the same rate at any hour, plus home spa visits in Gurugram on request.",
  },

  intro: {
    eyebrow: "After hours",
    title: "The spa Gurgaon drives to after hours",
    paras: [
      "Gurgaon's working day does not end at six. Calls with other time zones run past midnight, gyms stay busy until late, and by the time most professionals are free, many spas around Golf Course Road and MG Road have closed. That is the gap we fill.",
      `We are at ${ASSET}, Aerocity, straight up NH-48 from Gurugram, past Shiv Murti. Late at night the drive is quick and the spa is quiet: a private room, fresh linen, a shower and a therapist who asks where it hurts before starting.`,
      "When a drive is the last thing you want after a long day, home spa in Gurugram brings the same massage to your apartment.",
    ],
  },

  highlightsTitle: "Why Gurgaon books with us",
  highlights: [
    {
      icon: "moon",
      title: "Open long after Gurgaon closes",
      desc: "Book at 11 PM, 1 AM or 5 AM: same rate, no night surcharge.",
    },
    {
      icon: "dumbbell",
      title: "Recovery-focused massage",
      desc: "Deep tissue, Russian and Thai for desk posture, lifting and running.",
    },
    {
      icon: "route",
      title: "One straight drive on NH-48",
      desc: "No turns through the city, and easy parking in the Aerocity district.",
    },
    {
      icon: "home",
      title: "Home spa in Gurgaon",
      // TODO(confirm): which Gurugram sectors home visits cover.
      desc: "A therapist comes to your apartment with a table, linen and oils. WhatsApp your sector to check.",
    },
  ],

  bodyMassage: {
    eyebrow: "Desk body or gym body",
    title: "Body massage in Gurgaon for desk-bound and gym-trained bodies",
    paras: [
      "Most requests from Gurgaon fall into two groups. The desk body has rounded shoulders, a stiff neck from screens and a tight lower back from hours in a chair. The gym body has sore legs, tight hips and shoulders from lifting, running or weekend sport. Each needs a different massage.",
      "For the desk body, deep tissue or a head, neck & shoulder session works into the knots across the upper back. For the gym body, Russian massage speeds recovery and Thai adds assisted stretching for hips and hamstrings. Sessions run in a private room at the [same rate](/#pricing) whether you arrive at 7 PM or 2 AM.",
    ],
    points: [
      { title: "For the desk body", text: "Deep tissue or head, neck & shoulder massage for screen posture." },
      { title: "For the gym body", text: "Russian massage for recovery, or Thai for tight hips and hamstrings." },
      { title: "For a real switch-off", text: "Full body or aromatherapy at light-to-medium pressure, then a shower." },
      { title: "For two", text: "Couple massage in a private double room: an easy weekend plan up the highway." },
    ],
  },

  treatmentsTitle: "Massages Gurgaon guests book most",
  treatmentsIntro:
    "Available at our spa off NH-48, and for most treatments as a home spa visit in Gurugram.",
  treatments: [
    { id: "deep-tissue", note: "The Gurgaon favourite: slow, firm pressure into the upper back, neck and lower back after long screen days." },
    { id: "russian", note: "Brisk classical kneading and friction, ideal after heavy training or a long run." },
    { id: "thai", note: "Clothed and oil-free with assisted stretches. You leave more mobile, not sleepy." },
    { id: "full-body", note: "A complete warm-oil massage at your chosen pressure: the all-round reset after a long week." },
    { id: "head-shoulder", note: "Thirty to forty-five minutes on the scalp, neck and shoulders for screen fatigue." },
    { id: "hot-stone", note: "Heat from basalt stones loosens muscles before the therapist works on them." },
    { id: "couple", note: "Two therapists, one private double room. Worth the drive for an anniversary or birthday." },
    { id: "hotel-home", note: "Home spa in Gurgaon: a therapist arrives with a professional table, fresh linen and oils." },
  ],

  russianSpa: {
    eyebrow: "Russian massage",
    title: "Looking for a Russian spa in Gurgaon?",
    paras: [
      "A genuine Russian spa is defined by its massage. Russian massage was developed in sports and clinical practice: firm stroking, kneading, friction, percussion and vibration in a deliberate order, aimed at circulation and muscle recovery. For Gurgaon's runners, cyclists and gym regulars it is often a better fit than a soft relaxation massage.",
      "Russian and Indian therapists on our team each work in the technique they are trained in; mention a preference when booking and we will confirm who is available. Our spa sits right by Mahipalpur, so the [Russian spa in Mahipalpur](/) guide explains the full experience, and [Spa in Aerocity](/spa-in-aerocity/) has directions from the hotels and metro.",
    ],
    image: "thai-stretching-massage",
    imageAlt: "Therapist supporting a guest's head and shoulders in an assisted back stretch, for Gurgaon guests",
  },

  nearby: {
    title: "Travel times from Gurgaon (Gurugram)",
    intro: `Approximate times by road to ${ASSET}, Aerocity via NH-48. Evenings between 6 and 9 PM can add 15–20 minutes.`,
    // TODO(confirm): every travel time in this table.
    rows: [
      { place: "Ambience Mall / NH-48 border", time: "12–15 min", note: "Straight up NH-48" },
      { place: "Udyog Vihar", time: "15–20 min", note: "Via NH-48" },
      { place: "DLF Cyber City", time: "20–25 min", note: "Via NH-48, past Shiv Murti" },
      { place: "IFFCO Chowk / MG Road", time: "25–30 min", note: "Via NH-48" },
      { place: "DLF Phases 1–3", time: "25–30 min", note: "Via NH-48" },
      { place: "Sector 29 / Leisure Valley", time: "25–30 min", note: "Via NH-48" },
      { place: "Golf Course Road", time: "30–35 min", note: "Quicker after 10 PM" },
      { place: "Sohna Road", time: "35–45 min", note: "A home visit may be easier" },
    ],
  },

  gettingHere: [
    {
      icon: "car",
      title: "Drive up NH-48",
      desc: `Head towards Delhi on NH-48, take the Aerocity exit after Mahipalpur and ask for ${ASSET}.`,
    },
    {
      icon: "metro",
      title: "Why most guests drive",
      desc: "There is no direct metro from Gurgaon to Aerocity, so most guests drive or take a cab. Late at night it is a quick, clear run.",
    },
    {
      icon: "home",
      title: "Home spa in Gurugram",
      desc: "A therapist comes to your apartment with a table, linen and oils. WhatsApp your sector to check availability.",
    },
  ],

  guide: {
    eyebrow: "Gurgaon massage guide",
    title: "Deep tissue, Russian or Thai? Choosing a massage for a Gurgaon week",
    standfirst:
      "Gurgaon bodies tend to arrive with one of two problems: too much sitting or too much training. The right massage depends on which.",
    sections: [
      {
        heading: "If you sit all day",
        paras: [
          "Hours at a desk shorten the chest and hip muscles and overload the upper back and neck. Deep tissue massage is the most effective fix: slow, firm pressure along the shoulder blades, neck and lower back. Expect mild tenderness the next day; drink water and it eases quickly.",
        ],
      },
      {
        heading: "If you train hard",
        paras: [
          "After heavy lifting, long runs or weekend football, muscles are tight and tired. Russian massage lifts circulation and helps them recover, while Thai adds assisted stretches for hips, hamstrings and shoulders. Leave a day between a hard session and a deep massage if you can.",
        ],
      },
      {
        heading: "Drive in, or home spa in Gurgaon?",
        paras: [
          "Drive in for the full setting: a quiet private room, a shower and, where available, steam first. Book a [home spa visit](/contact/) when the day has been too long for another drive. The therapist, technique and pressure are the same either way, and the [treatment menu](/#services) explains each option.",
        ],
      },
    ],
    takeaways: [
      "Desk body: deep tissue or head, neck & shoulder massage.",
      "Gym body: Russian massage for recovery, Thai for mobility.",
      "The spa is open 24 hours, a straight drive up NH-48.",
      "For home spa in Gurgaon or Gurugram, WhatsApp your sector.",
    ],
  },

  faqs: [
    {
      q: "Is there a spa near Gurgaon open 24 hours?",
      a: "Yes. The Russian Spa Center is open 24 hours a day, 7 days a week, about 20–25 minutes from Cyber City via NH-48. Late-night slots are usually available the same evening, at the same rate as daytime.",
    },
    {
      q: "How far is The Russian Spa Center from Gurgaon?",
      a: "About 12–15 minutes from the Ambience Mall end of NH-48, 20–25 minutes from Cyber City and 30–35 minutes from Golf Course Road outside peak hours. Evenings between 6 and 9 PM can add 15–20 minutes.",
    },
    {
      q: "What is the price of a body massage for Gurgaon guests?",
      a: `${PRICE_SUMMARY} Home spa visits in Gurugram are quoted on WhatsApp based on your sector.`,
    },
    {
      q: "Do you offer home spa in Gurgaon and Gurugram?",
      a: "Yes. A certified therapist can visit your home in Gurugram with a professional massage table, fresh linen and oils. Send your sector and preferred time on WhatsApp to check availability.",
    },
    {
      q: "Which massage is best for desk workers?",
      a: "Deep tissue massage is usually best, because it releases the tight muscles across the upper back, neck and lower back that long hours of sitting create. A head, neck & shoulder session is a shorter alternative.",
    },
    {
      q: "Which massage is best after the gym?",
      a: "Russian massage, because its brisk kneading and friction increase circulation and help tired muscles recover. Thai massage is a good alternative if you want assisted stretching for tight hips and hamstrings.",
    },
    {
      q: "Is there a Russian spa in Gurgaon?",
      a: "Our spa is not in Gurgaon itself: it is in Aerocity, 20–25 minutes from Cyber City, and offers genuine Russian massage 24 hours a day. Our team includes Russian and Indian therapists; mention a preference when you book.",
    },
  ],

  geo: { lat: 28.4595, lng: 77.0266 },
  areaServedName: "Gurugram, Haryana",
  containedIn: "Gurugram",
};
