import type { LocationContent } from "../lib/location";
import { PRICE_SUMMARY } from "../lib/services";

/**
 * Mahipalpur is next door, across NH-48. Angle: the neighbourhood's hotels and
 * guest houses, residents of Mahipalpur Extension and Rangpuri, and the
 * "Russian spa in Mahipalpur" search — answered with how to tell a genuine
 * spa from a doubtful one. Replaces the old /russian-spa-in-mahipalpur/ page
 * (301-redirected here), so it carries that page's themes forward.
 */
export const MAHIPALPUR: LocationContent = {
  path: "/spa-in-mahipalpur/",
  areaName: "Mahipalpur",
  breadcrumb: "Spa in Mahipalpur",

  seo: {
    title: "Spa in Mahipalpur | Best Russian Spa & Body Massage, Open 24x7",
    description:
      "Best spa in Mahipalpur, 3–5 min across NH-48: Russian spa, full body massage, deep tissue & couple massage in private rooms. Hotel & home visits. Open 24x7.",
    ogTitle: "Spa in Mahipalpur — Russian Spa & Body Massage, Open 24 Hours",
    ogDescription:
      "Three to five minutes from Mahipalpur: private rooms, certified Russian & Indian therapists, full body and Russian massage, any hour.",
    keywords: [
      "spa in mahipalpur",
      "best spa in mahipalpur",
      "body massage in mahipalpur",
      "best body massage in mahipalpur",
      "russian spa in mahipalpur",
      "best russian spa in mahipalpur",
      "full body massage mahipalpur",
      "massage centre in mahipalpur",
      "spa near igi airport",
      "spa in mahipalpur extension",
    ],
  },

  hero: {
    eyebrow: "3–5 min from Mahipalpur · Open 24×7",
    h1Lead: "Best Russian Spa & Body Massage in",
    h1Highlight: "Mahipalpur",
    lead: [
      "Travelling, long working hours and airport schedules make for tiring days. The Russian Spa Center gives Mahipalpur a professional place to switch off — just across NH-48, with private rooms, certified therapists and the full massage menu at any hour.",
      "Staying at a Mahipalpur hotel or guest house? We can also come to you, with a massage table, fresh linen and oils.",
    ],
    image: "back-massage-mahipalpur",
    imageAlt: "Body massage in Mahipalpur by a certified spa therapist",
    facts: [
      { value: "3–5 min", label: "From Mahipalpur" },
      { value: "24×7", label: "Including holidays" },
      { value: "10 min", label: "From IGI Terminal 3" },
      { value: "Home", label: "& hotel visits" },
    ],
  },

  quickAnswer: {
    q: "Where is the best spa in Mahipalpur?",
    a: "The Russian Spa Center is the closest professional day spa to Mahipalpur — three to five minutes across NH-48 at Block-Asset No. 6, Aerocity. It is open 24 hours, with private rooms, certified Russian and Indian therapists, and full body, Russian, deep tissue, Thai and couple massage. Hotel and home visits are available across Mahipalpur.",
  },

  intro: {
    eyebrow: "Spa in Mahipalpur",
    title: "Find a spa in Mahipalpur for real relaxation",
    paras: [
      "Mahipalpur sits on the airport side of NH-48, between IGI Airport, Aerocity, Vasant Kunj and the road to Gurgaon. That location makes it home to hundreds of hotels and guest houses, airline and airport staff, and families in Mahipalpur Extension and Rangpuri — and it makes a good spa genuinely useful here.",
      "The Russian Spa Center is the professional option on Mahipalpur's doorstep. Cross NH-48 and you are in the Aerocity hospitality district, at a spa with closed private rooms, a written price list, fresh linen for every guest and therapists trained in classical technique. Whether you have just landed, are waiting for a flight, or simply live nearby, the session fits around your day — at 2 PM or 2 AM.",
      "Before you book, you can ask about treatments, therapist options, session length and timing on WhatsApp. Most Mahipalpur guests are on a table within an hour of their first message.",
    ],
  },

  highlightsTitle: "Why Mahipalpur books with us",
  highlights: [
    {
      icon: "route",
      title: "Just across NH-48",
      desc: "Three to five minutes by auto or cab from most of Mahipalpur — less time than finding parking in the village lanes.",
    },
    {
      icon: "home",
      title: "Guest house & home visits",
      desc: "Many Mahipalpur guest houses have no spa. We bring a therapist, table, linen and oils to your room.",
    },
    {
      icon: "wallet",
      title: "A written price list",
      desc: "The rate is agreed before the session starts — no vague 'packages' and no surprises at the end.",
    },
    {
      icon: "shield",
      title: "A professional spa only",
      desc: "Certified therapists, private rooms and clear house rules. We offer genuine spa and wellness treatments, nothing else.",
    },
  ],

  bodyMassage: {
    eyebrow: "Body massage in Mahipalpur",
    title: "The best body massage in Mahipalpur, for the way you feel today",
    paras: [
      "A good body massage in Mahipalpur should fit the reason you need it. Airport crews and frequent flyers usually want circulation back in their legs; residents working long shifts want the knots in their shoulders and lower back gone; visitors waiting for a flight want an hour of quiet. Our therapists ask first, then choose the technique and pressure.",
      "The full body massage is the one most Mahipalpur guests book — warm oil, back, shoulders, arms, legs, feet and scalp, at the pressure you ask for. For stubborn tension choose deep tissue; for a firmer, energising session choose Russian massage; and if you prefer no oil, Thai massage works fully clothed with stretches and acupressure.",
      "Depending on the technique, a massage can help ease everyday muscle tension, support better sleep and give you real downtime between journeys. Sessions run 60, 90 or 120 minutes, at the same rate day or night.",
    ],
    points: [
      {
        title: "Full body massage",
        text: "Head-to-toe oil massage — the safe, satisfying first choice for most guests.",
      },
      {
        title: "Deep tissue for back pain",
        text: "Slow, firm work on shoulders and lower back for long shifts and long drives.",
      },
      {
        title: "Russian massage for circulation",
        text: "Brisk kneading and friction for legs and backs that have been sitting for hours.",
      },
      {
        title: "Thai or Balinese for variety",
        text: "Stretching and acupressure (Thai) or a warm-oil blend of techniques (Balinese).",
      },
    ],
  },

  treatmentsTitle: "Massage treatments for Mahipalpur guests",
  treatmentsIntro:
    "Every treatment below is available at our spa, three to five minutes from Mahipalpur, and most can be booked as a home or hotel visit.",
  treatments: [
    {
      id: "full-body",
      note: "The most booked massage from Mahipalpur: warm oil, head to toe, with extra time wherever you are tight. Ideal after a shift or a flight.",
    },
    {
      id: "russian",
      note: "The genuine Russian technique — stroking, kneading, friction and vibration — for guests who searched for a Russian spa in Mahipalpur and want the real thing.",
    },
    {
      id: "deep-tissue",
      note: "Slow, firm pressure for chronic shoulder and lower-back knots. Expect a little soreness the next day — that is normal.",
    },
    {
      id: "thai",
      note: "Clothed, oil-free and energising. A good option if you are heading straight back to work or the airport.",
    },
    {
      id: "balinese",
      note: "Acupressure, skin rolling and warm oil — more varied than Swedish, gentler than deep tissue.",
    },
    {
      id: "hot-stone",
      note: "Heated basalt stones soften tight muscle so it releases with less pressure. Especially good on cold Delhi winter nights.",
    },
    {
      id: "couple",
      note: "Two therapists, one private double room, side-by-side sessions. Book a few hours ahead for evenings.",
    },
    {
      id: "hotel-home",
      note: "For Mahipalpur hotels, guest houses and homes: a therapist arrives with a professional table, linen and oils.",
    },
  ],

  russianSpa: {
    eyebrow: "Russian spa in Mahipalpur",
    title: "Looking for the best Russian spa in Mahipalpur?",
    paras: [
      "\"Russian spa\" is one of the most searched spa terms around Mahipalpur, and one of the most misused. A genuine Russian spa is built on Russian massage — a structured, medically rooted technique of stroking, kneading, friction, percussion and vibration — often paired with steam in the banya tradition. It is firm, warming and excellent for circulation.",
      "At The Russian Spa Center, Russian and Indian therapists each work in the technique they are trained in, and the treatment you book is the treatment you get, at the price on our list. If you would like a Russian therapist specifically, mention it when you book; schedules vary and we will tell you honestly who is available.",
      "Want the full picture of Russian spas across the airport belt? Our [Spa in Aerocity](/spa-in-aerocity/) page explains how hotel spas and day spas compare.",
    ],
    image: "deep-tissue-massage-aerocity",
    imageAlt: "Russian massage technique at the best Russian spa near Mahipalpur",
  },

  nearby: {
    title: "How far is the spa from your part of Mahipalpur?",
    intro: "Approximate times by road to Block-Asset No. 6, Aerocity. NH-48 can add 5–10 minutes in the evening peak.",
    rows: [
      { place: "Mahipalpur main road & village", time: "3–5 min", note: "Across NH-48 into Aerocity" },
      { place: "Mahipalpur Extension", time: "5–7 min", note: "Home visits available" },
      { place: "Mahipalpur hotel belt (NH-48)", time: "3–6 min", note: "In-room service on request" },
      { place: "Rangpuri", time: "8–10 min", note: "Via Mahipalpur and NH-48" },
      { place: "Shiv Murti / Rangpuri Pahadi", time: "8–12 min", note: "Short run along NH-48" },
      { place: "Vasant Kunj", time: "12–15 min", note: "Via Nelson Mandela Marg" },
      { place: "IGI Airport Terminal 3", time: "10–12 min", note: "Before or after your flight" },
      { place: "IGI Airport Terminal 1", time: "15–20 min", note: "Domestic departures" },
    ],
  },

  gettingHere: [
    {
      icon: "car",
      title: "By auto or cab",
      desc: "Ask for Asset No. 6, Aerocity. From most of Mahipalpur it is a single crossing of NH-48 — three to five minutes outside peak traffic.",
    },
    {
      icon: "home",
      title: "We come to you",
      desc: "Book a home or guest-house visit and a certified therapist arrives with a table, linen and oils. Share your location on WhatsApp.",
    },
    {
      icon: "plane",
      title: "Between flights",
      desc: "Staying near the airport for a layover? Give us your flight time and we will build the session around it.",
    },
  ],

  guide: {
    eyebrow: "Mahipalpur spa guide",
    title: "How to find a genuine spa in Mahipalpur",
    standfirst:
      "Mahipalpur has no shortage of places calling themselves a spa. Telling a professional one from a doubtful one takes about two minutes, if you know what to look for.",
    sections: [
      {
        heading: "What a professional spa looks like",
        paras: [
          "A real spa has a fixed address you can find on a map, a published price list, and treatment rooms you are welcome to see. Therapists ask about injuries, allergies and pressure before they start, and you are given fresh linen, a towel and access to a shower. The treatment you are quoted is the treatment you receive.",
          "You should feel free to ask questions on the phone or on WhatsApp before you go: the treatments available, the session length, the therapist's technique and the total price. A professional spa answers all of that plainly.",
        ],
      },
      {
        heading: "Red flags that mean walk away",
        paras: [
          "Be wary of a spa that will not state a price until you arrive, pushes vague \"packages\" with no description, cannot show you a private room, or sends someone to stop you on the road. Pressure to pay more mid-session is another clear sign. None of these happen at a spa that wants you to come back.",
          "The Russian Spa Center offers professional spa and wellness treatments only. Our [price list](/#pricing) is published, and the rate is confirmed before the session starts.",
        ],
      },
      {
        heading: "How to book a spa near Mahipalpur",
        paras: [
          "Message or call with your preferred treatment and an approximate time. You can ask about available therapists, session duration, home-visit availability and the total price. Confirming these details beforehand makes it easy to plan the visit around your travel or work schedule — and on most days we can confirm a slot within minutes.",
        ],
      },
      {
        heading: "Massage after a long journey",
        paras: [
          "Long flights, road journeys and hours of sitting make the body heavy and stiff, especially through the hips, lower back and calves. Some travellers book a massage straight after landing in Delhi; others prefer one before continuing their journey. Either way, a full body or Russian massage with attention to the legs is the usual recommendation — and a shower afterwards makes the onward trip far more comfortable.",
        ],
      },
    ],
    takeaways: [
      "We are 3–5 minutes from Mahipalpur, across NH-48 in Aerocity, open 24 hours.",
      "A genuine spa publishes prices, shows you the room and never adds charges mid-session.",
      "Full body massage is the best first choice; Russian or deep tissue for stiffness and pain.",
      "Home and guest-house visits are available across Mahipalpur — WhatsApp your location.",
    ],
  },

  faqs: [
    {
      q: "Which is the best spa in Mahipalpur?",
      a: "The Russian Spa Center is the nearest professional day spa to Mahipalpur, three to five minutes across NH-48 at Block-Asset No. 6, Aerocity. It is open 24 hours with private rooms, a published price list and certified Russian and Indian therapists.",
    },
    {
      q: "Is there a Russian spa in Mahipalpur open 24 hours?",
      a: "Yes. The Russian Spa Center offers Russian massage and the full spa menu 24 hours a day, 7 days a week, just across NH-48 from Mahipalpur. There is no night surcharge.",
    },
    {
      q: "What is the price of a body massage in Mahipalpur?",
      a: `${PRICE_SUMMARY} Home and guest-house visits in Mahipalpur are quoted on WhatsApp.`,
    },
    {
      q: "Do you offer home spa service in Mahipalpur?",
      a: "Yes. A certified therapist can visit your home, hotel or guest house in Mahipalpur and Mahipalpur Extension with a massage table, fresh linen and oils. Send your location and preferred time on WhatsApp to confirm availability.",
    },
    {
      q: "How far is the spa from Mahipalpur?",
      a: "Three to five minutes by road from most of Mahipalpur. We are at Block-Asset No. 6, Aerocity, directly across NH-48. Allow a few extra minutes during the evening peak.",
    },
    {
      q: "Which massage is best for back pain?",
      a: "Deep tissue massage is usually best for persistent back pain because it works slowly into the deeper muscle layers. If you prefer lighter pressure, a full body massage with extra focus on the back is a good alternative. Tell your therapist about any injury before you start.",
    },
    {
      q: "Is it okay to get a massage right after a flight?",
      a: "Yes — for most people a massage after a flight helps ease stiffness and swelling from sitting. Drink water, choose medium pressure, and if you have a medical condition such as recent surgery or a clotting disorder, check with your doctor first.",
    },
    {
      q: "Do I need to book in advance?",
      a: "Walk-ins are welcome, but a quick WhatsApp message guarantees a room and your preferred technique, especially between 8 PM and 1 AM and on weekends.",
    },
  ],

  geo: { lat: 28.5446, lng: 77.126 },
  areaServedName: "Mahipalpur, New Delhi",
  containedIn: "New Delhi",
};
