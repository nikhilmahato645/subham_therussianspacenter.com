import type { LocationContent } from "../lib/location";
import { PRICE_SUMMARY } from "../lib/services";

/**
 * Delhi: the city-wide page. Angle: how to choose a spa in Delhi and what a
 * body massage should cost and include — the intent behind the old blog
 * posts "body-massage-price-in-delhi" and "full-body-massage-in-delhi",
 * which are 301-redirected here, along with the old
 * /russian-spa-in-delhi-spa-in-aerocity-delhi/ page.
 */
export const DELHI: LocationContent = {
  path: "/spa-in-delhi/",
  areaName: "Delhi",
  breadcrumb: "Spa in Delhi",

  seo: {
    title: "Spa in Delhi | Best Russian Spa & Full Body Massage in Delhi 24x7",
    description:
      "Best spa in Delhi near IGI Airport: Russian spa, full body massage, deep tissue, Thai & couple massage in private rooms. Hotel & home spa. Open 24 hours.",
    ogTitle: "Spa in Delhi — Russian Spa & Full Body Massage, Open 24 Hours",
    ogDescription:
      "A professional day spa for all of New Delhi, in Aerocity: private rooms, certified therapists, a published price list and doors open all night.",
    keywords: [
      "spa in delhi",
      "best spa in delhi",
      "body massage in delhi",
      "full body massage in delhi",
      "russian spa in delhi",
      "best russian spa in delhi",
      "luxury spa in delhi",
      "body massage price in delhi",
      "24 hour spa in delhi",
      "spa in south delhi",
    ],
  },

  hero: {
    eyebrow: "Serving all of New Delhi from Aerocity · Open 24×7",
    h1Lead: "Best Spa, Russian Spa & Body Massage in",
    h1Highlight: "Delhi",
    lead: [
      "Delhi has thousands of places offering a massage and far fewer you would happily return to. The Russian Spa Center is a professional day spa near IGI Airport — private rooms, certified Russian and Indian therapists, a published price list and doors that never close.",
      "Easy to reach from Connaught Place on the Airport Express, from South and West Delhi by road, or book a hotel or home visit instead.",
    ],
    image: "spa-treatment-room-delhi",
    imageAlt: "Private massage room at a professional spa in Delhi",
    facts: [
      { value: "24×7", label: "Open all year" },
      { value: "~18 min", label: "From New Delhi station (metro)" },
      { value: "45+", label: "Massages & treatments" },
      { value: "10+ yrs", label: "Of experience" },
    ],
  },

  quickAnswer: {
    q: "Which is the best spa in Delhi for a full body massage?",
    a: "The best spa in Delhi for a full body massage is one with private rooms, certified therapists, a published price list and convenient hours. The Russian Spa Center, near IGI Airport, offers all four: full body, Russian, Swedish, deep tissue, Thai and couple massage, 24 hours a day, plus hotel and home spa visits.",
  },

  intro: {
    eyebrow: "Spa in Delhi",
    title: "A professional spa in Delhi, open whenever Delhi is",
    paras: [
      "Finding time to relax in Delhi is hard. Work, traffic, family and travel fill the day, and by the time you are free most good spas have closed. The Russian Spa Center was set up for exactly that city: a calm, professional spa near the airport that is open 24 hours, so a massage fits around your life rather than the other way round.",
      "We are based in Aerocity, which is better connected than it sounds. The Airport Express runs from New Delhi station to Aerocity in under twenty minutes; South Delhi, Vasant Kunj, Vasant Vihar and Chanakyapuri are a short drive; and [Dwarka](/spa-in-dwarka/) is two metro stops away. Guests from all over the city — and from [Gurgaon](/spa-in-gurgaon/) — make the trip because the experience is worth it.",
      "Every guest gets a private room, fresh linen and towels, a shower, and a therapist who asks about pressure, injuries and preferences before starting. The price is on our list and confirmed before you begin.",
    ],
  },

  highlightsTitle: "Why guests across Delhi choose us",
  highlights: [
    {
      icon: "clock",
      title: "Open 24 hours, every day",
      desc: "After a late shift, after a wedding, after a red-eye — any hour, with no night surcharge.",
    },
    {
      icon: "badge",
      title: "Certified, specialist therapists",
      desc: "Russian and Indian therapists trained in classical technique — Russian, Swedish, deep tissue, Thai and more.",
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
      "A full body massage is the most requested treatment in Delhi, and for good reason: it covers back, shoulders, neck, arms, hands, legs, feet and scalp in one session, so the whole body gets attention rather than just the obvious knots. With warm oil and long strokes it eases everyday tension, helps you sleep and gives the mind an hour off.",
      "At our spa, a full body massage starts with a short consultation about pressure, injuries and the areas that feel tightest. You are given privacy to change, covered with fresh linen throughout and only the area being worked on is uncovered. Sixty minutes is enough for a thorough session; ninety minutes leaves time for extra work on the back and legs; 120 minutes is a proper reset.",
      "Afterwards, take a shower, drink water and give yourself a few minutes before heading back into Delhi traffic. A little tenderness the next day is normal after firmer pressure.",
    ],
    points: [
      {
        title: "Consultation first",
        text: "Pressure, problem areas and any medical conditions — discussed before you lie down.",
      },
      {
        title: "Fully draped, fully private",
        text: "Fresh linen throughout, a closed room, and only the area being worked on uncovered.",
      },
      {
        title: "Your pressure, your pace",
        text: "Ask for firmer or lighter at any time — or stop the session whenever you wish.",
      },
      {
        title: "Time to come back down",
        text: "A shower and water afterwards, with no one rushing you out of the room.",
      },
    ],
  },

  treatmentsTitle: "Massage and spa treatments for Delhi",
  treatmentsIntro:
    "The full menu is available at our Aerocity spa, 24 hours a day — and most treatments can be booked as a hotel or home visit.",
  treatments: [
    {
      id: "full-body",
      note: "Delhi's favourite: a complete warm-oil massage from scalp to feet, at the pressure you choose. Ideal for general stress and tiredness.",
    },
    {
      id: "russian",
      note: "The genuine Russian technique — firm stroking, kneading and friction that lift circulation. The heart of any real Russian spa in Delhi.",
    },
    {
      id: "deep-tissue",
      note: "For Delhi's long commutes and longer working days: slow, firm pressure into chronic knots in the neck, shoulders and back.",
    },
    {
      id: "swedish",
      note: "Gentle, flowing and relaxing — the best introduction if you have never had a professional massage before.",
    },
    {
      id: "thai",
      note: "Oil-free and clothed, with assisted stretches along the body's energy lines. Leaves you lighter and more alert.",
    },
    {
      id: "aromatherapy",
      note: "Essential oils chosen for your mood: lavender to calm, eucalyptus to clear the head after a day of Delhi air.",
    },
    {
      id: "hot-stone",
      note: "Heated basalt stones that melt deep tension — especially welcome in Delhi's cold, foggy winter months.",
    },
    {
      id: "couple",
      note: "A private double room and two therapists, side by side — for anniversaries, birthdays or just a night out that isn't dinner.",
    },
  ],

  russianSpa: {
    eyebrow: "Russian spa in Delhi",
    title: "What a genuine Russian spa in Delhi should offer",
    paras: [
      "Search for a Russian spa in Delhi and you will find hundreds of listings. A genuine one is defined by its technique, not its marketing. Russian massage is a classical school developed in sports and clinical practice: stroking, kneading, friction, percussion and vibration in a deliberate sequence. Its aim is circulation, muscle tone and recovery, and it is often paired with steam from the banya tradition.",
      "At The Russian Spa Center, Russian and Indian therapists each work in the technique they are trained in, and the treatment you book is exactly the treatment you receive, at the published price. That is what to expect from any professional Russian spa in Delhi — and why our guests come back.",
      "For the Aerocity and Mahipalpur side of the story, see [Spa in Aerocity](/spa-in-aerocity/) and [Spa in Mahipalpur](/spa-in-mahipalpur/).",
    ],
    image: "deep-tissue-massage-aerocity",
    imageAlt: "Classical Russian massage technique at a Russian spa in Delhi",
  },

  nearby: {
    title: "How long does it take from your part of Delhi?",
    intro: "Approximate times to Block-Asset No. 6, Aerocity. The Airport Express is the quickest option from central Delhi at rush hour.",
    rows: [
      { place: "Connaught Place / New Delhi station", time: "15–20 min", note: "Airport Express to Aerocity station" },
      { place: "Chanakyapuri", time: "20–25 min", note: "By road via Sardar Patel Marg & NH-48" },
      { place: "Vasant Vihar", time: "15–20 min", note: "Via Nelson Mandela Marg" },
      { place: "Vasant Kunj", time: "12–15 min", note: "Via Mahipalpur" },
      { place: "Saket & Hauz Khas", time: "25–30 min", note: "Outer Ring Road towards NH-48" },
      { place: "South Extension / Defence Colony", time: "30–35 min", note: "Ring Road & Dhaula Kuan" },
      { place: "Karol Bagh / Rajendra Place", time: "30–35 min", note: "Or metro via Shivaji Stadium (Airport Express)" },
      { place: "Janakpuri & West Delhi", time: "25–30 min", note: "Via Palam / Dwarka link roads" },
    ],
  },

  gettingHere: [
    {
      icon: "metro",
      title: "Airport Express from central Delhi",
      desc: "Board at New Delhi or Shivaji Stadium, get off at Aerocity, and walk five minutes to Asset No. 6. The most predictable route at rush hour.",
    },
    {
      icon: "car",
      title: "By road from South & West Delhi",
      desc: "Head for NH-48 and the Aerocity exit, then ask for Block-Asset No. 6. Parking is easy in the hospitality district.",
    },
    {
      icon: "home",
      title: "Hotel or home spa",
      desc: "Book a visit and a certified therapist comes to your hotel or home with a table, linen and oils. WhatsApp your area to check availability.",
    },
  ],

  guide: {
    eyebrow: "Delhi spa guide",
    title: "Body massage price in Delhi — and how to choose a spa",
    standfirst:
      "Massage prices in Delhi range from a few hundred rupees to many thousands. The difference is rarely the massage alone — it is the setting, the therapist, the time of day and what the price actually includes.",
    sections: [
      {
        heading: "What affects the price of a body massage in Delhi",
        paras: [
          "Five things drive the price: duration (60, 90 or 120 minutes), technique (a specialist deep tissue, Russian or hot stone session costs more than a basic oil massage), the therapist's training, the setting (a private room with a shower versus a curtained cubicle) and the format (a hotel or home visit includes the therapist's travel).",
          "Time of day matters at some spas, too, with late-night surcharges. At The Russian Spa Center there are none — the rate on our [price list](/#pricing) applies at every hour.",
        ],
      },
      {
        heading: "What a fair price should include",
        paras: [
          "Whatever you pay, a professional session should include a private room, fresh linen and towels, quality oils, a consultation before the massage, a shower afterwards and no pressure to buy extras. If a quoted price does not say what is included, ask before you go. If the price changes once you arrive, leave.",
        ],
      },
      {
        heading: "How to choose the best spa in Delhi",
        paras: [
          "Check the reviews on Google, not just the spa's own website. Look for a fixed address, a published menu and price list, and a spa that will happily answer questions on the phone. Visit at a quiet hour the first time and ask to see the room. And choose the technique, not just the spa: a good therapist for deep tissue is not always the right one for a relaxing Swedish massage.",
        ],
      },
      {
        heading: "Spa or massage — what's the difference?",
        paras: [
          "A massage is one treatment: a therapist working on your muscles for a set time. A spa is the whole setting around it — the private room, shower, steam, the quiet before and after. If you only need a knot worked out, a focused massage is enough. If you want to properly switch off, the spa visit is the point. [The Russian Spa Center](/) is built for the second, with the first done properly.",
        ],
      },
    ],
    takeaways: [
      "Massage prices in Delhi vary with duration, technique, therapist, setting and format.",
      "A fair price includes a private room, fresh linen, quality oils and a shower.",
      "Judge a spa by its Google reviews, published prices and willingness to show you the room.",
      "The Russian Spa Center charges the same rate at every hour — no night surcharge.",
    ],
  },

  faqs: [
    {
      q: "Which is the best spa in Delhi?",
      a: "The best spa in Delhi for you is one with private rooms, certified therapists, published prices and hours that suit you. The Russian Spa Center, at Block-Asset No. 6, Aerocity near IGI Airport, is open 24 hours and offers full body, Russian, Swedish, deep tissue, Thai and couple massage in private rooms.",
    },
    {
      q: "What is the price of a full body massage in Delhi?",
      a: `Prices in Delhi vary widely with duration, technique and setting. At The Russian Spa Center: ${PRICE_SUMMARY.charAt(0).toLowerCase()}${PRICE_SUMMARY.slice(1)} There is no night surcharge.`,
    },
    {
      q: "Is there a Russian spa in Delhi open 24 hours?",
      a: "Yes. The Russian Spa Center offers Russian massage and the full spa menu 24 hours a day, 7 days a week, in Aerocity near IGI Airport — about 15–20 minutes from Connaught Place on the Airport Express.",
    },
    {
      q: "How do I reach The Russian Spa Center from central Delhi?",
      a: "Take the Airport Express Line from New Delhi or Shivaji Stadium station to Aerocity — under twenty minutes — and walk five minutes to Block-Asset No. 6. By road it is 30–40 minutes from Connaught Place, depending on traffic.",
    },
    {
      q: "Do you offer hotel and home spa service in Delhi?",
      a: "Yes. Certified therapists can visit hotels and homes in many parts of Delhi with a massage table, fresh linen and oils. Send your area and preferred time on WhatsApp and we will confirm availability and the rate.",
    },
    {
      q: "What is the difference between a spa and a massage?",
      a: "A massage is a single treatment on your muscles. A spa is the full setting around it — a private room, shower, steam and time to unwind before and after. The Russian Spa Center offers both: professional massage in a calm, private spa environment.",
    },
    {
      q: "Is a full body massage good for stress?",
      a: "Yes. A full body massage with slow, steady strokes helps the body relax, eases muscle tension and often improves sleep the same night. For stress specifically, ask for Swedish or aromatherapy at light-to-medium pressure.",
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
