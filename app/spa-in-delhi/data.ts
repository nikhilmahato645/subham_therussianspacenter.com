import type { LocationContent } from "../lib/location";
import { PRICE_SUMMARY } from "../lib/services";
import { ADDRESS, STATS } from "../lib/site";

/** "Block-Asset No. 6": the short form of the street address, read from site.ts. */
const ASSET = ADDRESS.street.split(",")[0];
const stat = (label: string) => STATS.find((s) => s.label === label)!;

/**
 * Delhi: the city-wide page. Primary keyword: "spa in delhi". Angle: how to
 * choose a spa in Delhi and what a body massage should cost and include — the
 * intent behind the old blog posts "body-massage-price-in-delhi" and
 * "full-body-massage-in-delhi", which are 301-redirected here, along with the
 * old /russian-spa-in-delhi-spa-in-aerocity-delhi/ page.
 */
export const DELHI: LocationContent = {
  path: "/spa-in-delhi/",
  areaName: "Delhi",
  breadcrumb: "Spa in Delhi",

  seo: {
    title: "Spa in Delhi | Russian Spa & Full Body Massage, Open 24x7",
    description:
      "Spa in Delhi near IGI Airport, open 24x7: full body massage, Russian massage and couple spa in private rooms, with a published price list. Book on WhatsApp.",
    ogTitle: "Spa in Delhi — Russian Spa & Full Body Massage, Open 24 Hours",
    ogDescription:
      "A professional day spa for all of New Delhi, in Aerocity: private rooms, certified therapists, a published price list and doors open all night.",
    keywords: [
      "spa in delhi",
      "best spa in delhi",
      "full body massage in delhi",
      "body massage in delhi",
      "russian spa in delhi",
      "body massage price in delhi",
      "24 hour spa in delhi",
      "luxury spa in delhi",
    ],
  },

  hero: {
    eyebrow: "Serving all of New Delhi from Aerocity · Open 24×7",
    h1Lead: "Best",
    h1Highlight: "Spa in Delhi",
    h1Tail: " for Russian & Full Body Massage",
    lead: [
      "Delhi has thousands of places offering a massage and far fewer you would happily return to. The Russian Spa Center is a professional spa in Delhi near IGI Airport, with private rooms, certified Russian and Indian therapists, a published price list and doors that never close.",
      "Reach us from Connaught Place on the Airport Express, from South and West Delhi by road, or book a hotel or home visit instead.",
    ],
    image: "spa-treatment-room-delhi",
    imageAlt: "Two therapists giving side-by-side leg massages in a twin treatment room in Delhi",
    facts: [
      { value: "24×7", label: "Open all year" },
      // TODO(confirm): Airport Express time from New Delhi station to Aerocity.
      { value: "~18 min", label: "From New Delhi station (metro)" },
      { value: stat("Massages & treatments").value, label: "Massages & treatments" },
      { value: stat("Years of experience").value, label: "Years of experience" },
    ],
  },

  quickAnswer: {
    q: "Which is the best spa in Delhi for a full body massage?",
    a: "Look for private rooms, certified therapists, a published price list and convenient hours. The Russian Spa Center, in Aerocity near IGI Airport, offers all four: full body, Russian, Swedish, deep tissue, Thai and couple massage, 24 hours a day, plus hotel and home spa visits.",
  },

  intro: {
    eyebrow: "About the spa",
    title: "A 24-hour spa in Delhi, near IGI Airport",
    paras: [
      "Finding time to relax in Delhi is hard. Work, traffic, family and travel fill the day, and by the time you are free most good spas have closed. The Russian Spa Center was set up for exactly that city: a calm, professional spa that is open 24 hours, so a massage fits around your life rather than the other way round.",
      // TODO(confirm): "under twenty minutes" New Delhi station → Aerocity on the Airport Express.
      "We are in Aerocity, which is better connected than it sounds. The Airport Express runs from New Delhi station to Aerocity in under twenty minutes, South Delhi and Vasant Kunj are a short drive, [Dwarka](/spa-in-dwarka/) is two metro stops away and [Gurgaon](/spa-in-gurgaon/) is a straight run up NH-48.",
    ],
  },

  highlightsTitle: "Why guests across Delhi choose us",
  highlights: [
    {
      icon: "clock",
      title: "Open 24 hours, every day",
      desc: "After a late shift, a wedding or a red-eye flight, with no night surcharge.",
    },
    {
      icon: "badge",
      title: "Specialist therapists",
      desc: "Russian and Indian therapists trained in Russian, Swedish, deep tissue, Thai and more.",
    },
    {
      icon: "wallet",
      title: "A published price list",
      desc: "No vague packages. You know the rate before you arrive and pay exactly that.",
    },
    {
      icon: "home",
      title: "Hotel & home visits",
      desc: "A therapist comes to you with a table, linen and oils. WhatsApp your area to check.",
    },
  ],

  bodyMassage: {
    eyebrow: "What to expect",
    title: "Full body massage in Delhi: what to expect",
    paras: [
      "A full body massage is the most requested treatment in Delhi because it covers back, shoulders, neck, arms, hands, legs, feet and scalp in one session, so the whole body gets attention rather than just the obvious knots. Warm oil and long strokes ease everyday tension and help you sleep.",
      "Each session starts with a short consultation about pressure, injuries and the areas that feel tightest. You change in private and stay covered with fresh linen, with only the area being worked on uncovered. Sixty minutes is thorough; ninety leaves time for extra work on the back and legs; 120 minutes is a proper reset.",
    ],
    points: [
      { title: "Consultation first", text: "Pressure, problem areas and medical conditions, discussed before you lie down." },
      { title: "Fully draped, fully private", text: "Fresh linen throughout and a closed room." },
      { title: "Your pressure, your pace", text: "Ask for firmer or lighter at any time, or stop whenever you wish." },
      { title: "Time to come back down", text: "A shower and water afterwards, with no one rushing you out." },
    ],
  },

  treatmentsTitle: "Massage and spa treatments for Delhi",
  treatmentsIntro:
    "The full menu is available around the clock at our spa in Delhi's Aerocity district, and most treatments can be booked as a hotel or home visit.",
  treatments: [
    { id: "full-body", note: "Delhi's favourite: a complete warm-oil massage from scalp to feet, for general stress and tiredness." },
    { id: "russian", note: "The genuine Russian technique: firm stroking, kneading and friction that lift circulation." },
    { id: "deep-tissue", note: "For long commutes and longer working days: slow, firm pressure into chronic knots." },
    { id: "swedish", note: "Gentle and flowing, and the best introduction if you have never had a professional massage." },
    { id: "thai", note: "Oil-free and clothed, with assisted stretches. You leave lighter and more alert." },
    { id: "aromatherapy", note: "Lavender to calm, eucalyptus to clear the head after a day of Delhi air." },
    { id: "hot-stone", note: "Heated basalt stones that soften deep tension, especially welcome in Delhi's foggy winters." },
    { id: "couple", note: "A private double room and two therapists side by side, for anniversaries and birthdays." },
  ],

  russianSpa: {
    eyebrow: "Russian massage",
    title: "What a genuine Russian spa in Delhi should offer",
    paras: [
      "Plenty of listings use the word “Russian”; a genuine one is defined by its technique. Russian massage is a classical school of stroking, kneading, friction, percussion and vibration in a deliberate sequence, aimed at circulation and recovery, and often paired with steam from the banya tradition.",
      "At The Russian Spa Center, Russian and Indian therapists each work in the technique they are trained in, and you receive exactly the treatment you booked at the published price. For the airport side of the city, see [Spa in Aerocity](/spa-in-aerocity/) and our guide to the [Russian spa in Mahipalpur](/).",
    ],
    image: "deep-tissue-massage-aerocity",
    imageAlt: "Therapist pressing her forearm into a guest's shoulder during a firm back massage in Delhi",
  },

  nearby: {
    title: "How long does it take from your part of Delhi?",
    intro: `Approximate times to ${ASSET}, Aerocity. The Airport Express is the quickest option from central Delhi at rush hour.`,
    // TODO(confirm): every travel time in this table.
    rows: [
      { place: "Connaught Place / New Delhi station", time: "15–20 min", note: "Airport Express to Aerocity station" },
      { place: "Chanakyapuri", time: "20–25 min", note: "By road via NH-48" },
      { place: "Vasant Vihar", time: "15–20 min", note: "Via Nelson Mandela Marg" },
      { place: "Vasant Kunj", time: "12–15 min", note: "Via Mahipalpur" },
      { place: "Saket & Hauz Khas", time: "25–30 min", note: "Outer Ring Road towards NH-48" },
      { place: "Karol Bagh / Rajendra Place", time: "30–35 min", note: "Or Airport Express from Shivaji Stadium" },
    ],
  },

  gettingHere: [
    {
      icon: "metro",
      title: "Airport Express from central Delhi",
      desc: `Board at New Delhi or Shivaji Stadium, get off at Aerocity and walk five minutes to ${ASSET}.`,
    },
    {
      icon: "car",
      title: "By road from South & West Delhi",
      desc: "Head for NH-48 and the Aerocity exit. Parking is easy in the hospitality district.",
    },
    {
      icon: "home",
      title: "Hotel or home spa",
      desc: "A certified therapist comes to you with a table, linen and oils. WhatsApp your area to check availability.",
    },
  ],

  guide: {
    eyebrow: "Delhi price guide",
    title: "Body massage price in Delhi, and how to choose a spa",
    standfirst:
      "Massage prices in Delhi range from a few hundred rupees to many thousands. The difference is rarely the massage alone; it is the setting, the therapist and what the price actually includes.",
    sections: [
      {
        heading: "What affects the price of a body massage in Delhi",
        paras: [
          "Five things drive it: duration (60, 90 or 120 minutes), technique, the therapist's training, the setting (a private room with a shower versus a curtained cubicle) and the format, since a hotel or home visit includes travel. Some spas also add a late-night surcharge. We do not: the rate on our [price list](/#pricing) applies at every hour.",
        ],
      },
      {
        heading: "What a fair price should include",
        paras: [
          "A private room, fresh linen and towels, quality oils, a consultation before the massage, a shower afterwards and no pressure to buy extras. If a quote does not say what is included, ask before you go. If the price changes when you arrive, leave.",
        ],
      },
      {
        heading: "How to choose the best spa in Delhi",
        paras: [
          "Check Google reviews, not just the spa's own website. Look for a fixed address, published prices and staff who answer questions on the phone, and ask to see the room on your first visit. Choose the technique as well as the spa: a good deep tissue therapist is not always the right one for a slow Swedish massage.",
        ],
      },
    ],
    takeaways: [
      "Massage prices in Delhi vary with duration, technique, therapist, setting and format.",
      "A fair price includes a private room, fresh linen, quality oils and a shower.",
      "Judge a spa by its Google reviews, published prices and willingness to show you the room.",
      "Our spa in Delhi charges the same rate at every hour, with no night surcharge.",
    ],
  },

  faqs: [
    {
      q: "Which is the best spa in Delhi?",
      a: "The best one for you has private rooms, certified therapists, published prices and hours that suit you. The Russian Spa Center, in Aerocity near IGI Airport, is open 24 hours and offers full body, Russian, Swedish, deep tissue, Thai and couple massage in private rooms.",
    },
    {
      q: "What is the price of a full body massage in Delhi?",
      a: `Prices in Delhi vary widely with duration, technique and setting. At The Russian Spa Center, ${PRICE_SUMMARY.charAt(0).toLowerCase()}${PRICE_SUMMARY.slice(1)} There is no night surcharge.`,
    },
    {
      q: "Is there a Russian spa in Delhi open 24 hours?",
      a: "Yes. The Russian Spa Center offers Russian massage and the full spa menu 24 hours a day, 7 days a week, in Aerocity near IGI Airport, about 15–20 minutes from Connaught Place on the Airport Express.",
    },
    {
      q: "How do I reach The Russian Spa Center from central Delhi?",
      // TODO(confirm): 30–40 min by road from Connaught Place.
      a: `Take the Airport Express Line from New Delhi or Shivaji Stadium station to Aerocity and walk five minutes to ${ASSET}. By road it is 30–40 minutes from Connaught Place, depending on traffic.`,
    },
    {
      q: "Do you offer hotel and home spa service in Delhi?",
      a: "Yes. Certified therapists can visit hotels and homes in many parts of Delhi with a massage table, fresh linen and oils. Send your area and preferred time on WhatsApp to confirm availability and the rate.",
    },
    {
      q: "What is the difference between a spa and a massage?",
      a: "A massage is a single treatment on your muscles. A spa is the full setting around it: a private room, shower, steam and time to unwind before and after. The Russian Spa Center offers professional massage in a calm, private spa environment.",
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
