import type { LocationContent } from "../lib/location";
import { PRICE_SUMMARY } from "../lib/services";

/**
 * Aerocity is the premises itself. Angle: the hospitality district —
 * travellers, hotel guests, late arrivals, Worldmark offices. This URL ranked
 * on the old site, so it keeps its exact path and its core message
 * ("relaxing Russian spa in Aerocity … relaxation, comfort, hygiene").
 */
export const AEROCITY: LocationContent = {
  path: "/spa-in-aerocity/",
  areaName: "Aerocity",
  breadcrumb: "Spa in Aerocity",

  seo: {
    title: "Spa in Aerocity | Best Body Massage & Luxury Russian Spa 24x7",
    description:
      "Looking for the best spa in Aerocity? Full body massage, Russian spa, couple massage & in-room hotel spa near IGI Airport. Private rooms, open 24x7.",
    ogTitle: "Spa in Aerocity — Open 24 Hours, Minutes From Your Hotel",
    ogDescription:
      "Hotel spas close at 10 PM. We don't. Body massage, Russian massage and couple spa in Aerocity, New Delhi, with in-room hotel service.",
    keywords: [
      "spa in aerocity",
      "best spa in aerocity",
      "body massage in aerocity",
      "russian spa in aerocity",
      "luxury spa in aerocity",
      "massage spa in aerocity",
      "spa near delhi airport",
      "spa in aerocity delhi",
      "24 hour spa aerocity",
      "hotel spa aerocity",
    ],
  },

  hero: {
    eyebrow: "Block-Asset No. 6, Aerocity · Open 24×7",
    h1Lead: "Best Spa & Body Massage in",
    h1Highlight: "Aerocity",
    h1Tail: ", New Delhi",
    lead: [
      "Looking for a relaxing spa in Aerocity? The Russian Spa Center is a private day spa inside the hospitality district — full body massage, Russian massage, Swedish, deep tissue, Thai and couple sessions by certified therapists, in closed, spotless rooms.",
      "Hotel spas here close by 9 or 10 PM. We don't close at all, so the 1 AM arrival, the after-dinner unwind and the pre-flight reset are a short walk or ride away.",
    ],
    image: "luxury-spa-suite-aerocity",
    imageAlt: "Luxury massage suite at The Russian Spa Center, New Delhi",
    facts: [
      { value: "24×7", label: "Open every day" },
      { value: "2–5 min", label: "From Aerocity hotels" },
      { value: "10 min", label: "From IGI Terminal 3" },
      { value: "Private", label: "Single & couple rooms" },
    ],
  },

  quickAnswer: {
    q: "Which is the best spa in Aerocity?",
    a: "The best spa in Aerocity is one that is open when you need it, close to your hotel and fully private. The Russian Spa Center, at Block-Asset No. 6, is open 24 hours, a few minutes from every Aerocity hotel, and offers full body, Russian, Swedish, deep tissue, Thai and couple massage in private rooms.",
  },

  intro: {
    eyebrow: "Spa in Aerocity, Delhi",
    title: "A luxury spa in Aerocity, built around a traveller's clock",
    paras: [
      "Aerocity is Delhi's front door. Within a few hundred metres of our spa are some of the city's busiest five-star hotels, the Worldmark office towers and the Airport Express metro — and almost everyone passing through is tired in the same way: stiff from a long flight, wired from a late meeting, or simply too far from home to switch off.",
      "That is who The Russian Spa Center was built for. We offer professionally managed spa treatments designed around relaxation, comfort, hygiene and personal care. You get a private room, a therapist who asks about pressure and problem areas before starting, fresh linen opened in front of you and a shower afterwards. No waiting lounge full of strangers, and no rush at the end.",
      "We are also the Aerocity spa for people who are not travelling at all. Many regulars drive in from [Mahipalpur](/spa-in-mahipalpur/), [Dwarka](/spa-in-dwarka/) and [South Delhi](/spa-in-delhi/) because Aerocity is easy to reach, easy to park in, and calmer than the city centre after dark.",
    ],
  },

  highlightsTitle: "Why Aerocity guests book with us",
  highlights: [
    {
      icon: "moon",
      title: "Open after the hotel spas close",
      desc: "Our busiest Aerocity hours are 10 PM to 3 AM — exactly when in-house hotel spas have shut for the night.",
    },
    {
      icon: "bed",
      title: "In-room hotel spa service",
      desc: "Staying at an Aerocity hotel? A therapist can come to your room with a massage table, linen and oils.",
    },
    {
      icon: "timer",
      title: "Planned around your flight",
      desc: "Tell us your departure time and we plan the session backwards from it, shower included.",
    },
    {
      icon: "briefcase",
      title: "Discreet and business-friendly",
      desc: "Punctual, quick to confirm and quiet — easy to fit between meetings at Worldmark or a conference hotel.",
    },
  ],

  bodyMassage: {
    eyebrow: "Body massage in Aerocity",
    title: "Body massage in Aerocity for every kind of tired",
    paras: [
      "A body massage in Aerocity is usually booked for one of three reasons: recovery after a flight, relief after a week at a desk, or simply an hour of quiet. The right massage is different for each, so our therapists begin with a short consultation instead of a fixed routine.",
      "Our full body massage covers back, shoulders, neck, arms, legs, feet and scalp with warm oil, at the pressure you choose. If you want something firmer, deep tissue works slowly into knots in the shoulders and lower back. If you would rather stay clothed, Thai massage uses stretching and acupressure instead of oil.",
      "Every session — 60, 90 or 120 minutes — runs in a private room, and the rate at 3 AM is the same as the rate at 3 PM.",
    ],
    points: [
      {
        title: "After a long-haul flight",
        text: "Full body or Russian massage focused on the hips, lower back and calves, where hours in a seat collect.",
      },
      {
        title: "After a week of meetings",
        text: "Deep tissue or head, neck & shoulder work for laptop posture and tension headaches.",
      },
      {
        title: "To sleep before an early departure",
        text: "Slow Swedish or aromatherapy with lavender, timed so you are back in your hotel within the hour.",
      },
      {
        title: "For two",
        text: "Couple massage in a private double room — a favourite for anniversaries during a Delhi stopover.",
      },
    ],
  },

  treatmentsTitle: "Spa treatments in Aerocity",
  treatmentsIntro:
    "The full menu is available at our Aerocity spa and, for most treatments, in your hotel room.",
  treatments: [
    {
      id: "full-body",
      note: "Our most booked treatment from the Aerocity hotels: warm oil, head to toe, at the pressure you choose. The right first choice if you are unsure.",
    },
    {
      id: "russian",
      note: "Brisk kneading and friction that wake up stiff muscles and sluggish circulation — the classic fix for legs and back after a long flight.",
    },
    {
      id: "deep-tissue",
      note: "For the business traveller: slow, firm work on the neck, shoulders and lower back that a week of laptops and boardrooms leaves behind.",
    },
    {
      id: "swedish",
      note: "Long, gliding strokes at light-to-medium pressure. The gentlest way to bring a jet-lagged nervous system back down.",
    },
    {
      id: "thai",
      note: "No oil and fully clothed — handy between meetings when you do not want to shower and change.",
    },
    {
      id: "aromatherapy",
      note: "Lavender or vetiver blends worked slowly. Book it late if you need to sleep before a 6 AM departure.",
    },
    {
      id: "couple",
      note: "Two therapists, one private double room. Popular with couples on a Delhi stopover or celebrating at an Aerocity hotel.",
    },
    {
      id: "hotel-home",
      note: "Stay in your room: a certified therapist arrives at your Aerocity hotel with a table, fresh linen and oils.",
    },
  ],

  russianSpa: {
    eyebrow: "Russian spa in Aerocity",
    title: "The Russian spa in Aerocity, explained",
    paras: [
      "Guests often ask what makes a Russian spa different. At its core is Russian massage — a structured technique of stroking, kneading, friction, percussion and vibration developed in Russian sports and clinical practice. It is firmer and more energising than Swedish massage, and particularly good at restoring circulation in legs and backs that have been sitting for hours.",
      "At our Russian spa in Aerocity, Russian and Indian therapists each work in the technique they know best. Warm up with steam before a Russian massage and the muscles release faster, so the work goes deeper with less pressure. Ask about therapist and steam availability when you book.",
      "Comparing Russian spas across the airport belt? See our page on the [Russian spa in Mahipalpur](/spa-in-mahipalpur/) for what to look for — and what to walk away from.",
    ],
    image: "body-massage-for-men",
    imageAlt: "Russian massage on the back at a Russian spa in Aerocity",
  },

  nearby: {
    title: "How close is the spa to your Aerocity hotel?",
    intro: "Approximate times from Block-Asset No. 6, Aerocity. Allow extra time between 6 and 9 PM.",
    rows: [
      { place: "Lemon Tree Premier & Red Fox", time: "1–2 min", note: "Same Asset No. 6 address — a short walk" },
      { place: "JW Marriott Aerocity", time: "3–5 min", note: "In-room spa service available" },
      { place: "Pullman & Novotel Aerocity", time: "3–5 min", note: "Short walk through the Aerocity plaza" },
      { place: "Andaz Delhi", time: "3–5 min", note: "Popular for late-night bookings" },
      { place: "Roseate House", time: "3–5 min", note: "Message ahead for in-room service" },
      { place: "Holiday Inn · ibis · Aloft", time: "3–5 min", note: "Short drive around the Aerocity loop" },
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
      desc: "From Terminal 3, take Airport Road towards Aerocity and ask for Asset No. 6. Around 10–12 minutes outside rush hour.",
    },
    {
      icon: "metro",
      title: "By Airport Express metro",
      desc: "Get off at Aerocity station on the Airport Express Line. We are a five-minute walk into the hospitality district.",
    },
    {
      icon: "bed",
      title: "Or don't leave your hotel",
      desc: "Book an in-room session and a therapist comes to you with everything needed. WhatsApp your hotel name to check availability.",
    },
  ],

  guide: {
    eyebrow: "Aerocity spa guide",
    title: "Hotel spa or day spa in Aerocity? How to choose",
    standfirst:
      "Almost every Aerocity hotel has a spa of its own, so why do so many hotel guests book a day spa instead? It usually comes down to three things: hours, choice and privacy.",
    sections: [
      {
        heading: "Hours: when you can actually go",
        paras: [
          "In-house hotel spas in Aerocity typically take their last booking between 8 and 10 PM. That suits a guest who arrives at lunchtime, but many international flights land in Delhi late at night or before dawn. A 24-hour spa in Aerocity is the only option between midnight and 7 AM — exactly when a body coming off a long-haul flight needs it most.",
          "Because we are open around the clock, the slot you want is usually available the same day. Weekend nights between 9 PM and 1 AM fill first, so message us a few hours ahead for those.",
        ],
      },
      {
        heading: "Choice: one short menu, or a specialist for each technique",
        paras: [
          "Hotel spas tend to offer a short menu performed by a small team. At a dedicated day spa you choose the technique — Russian, Swedish, deep tissue, Thai, Balinese, aromatherapy or hot stone — and are matched with a therapist who specialises in it. If you already know what works for your back, that difference matters.",
          "Not sure? Book a [full body massage](/#services), describe what feels tight, and your therapist will adjust as the session goes.",
        ],
      },
      {
        heading: "Privacy, hygiene and what to check anywhere you book",
        paras: [
          "The basics should be non-negotiable: a closed private room, fresh linen for every guest, clean towels, a shower, and a therapist who asks about injuries and pressure before starting. You should be able to change the pressure or stop at any time. A spa that cannot show you the room before you pay is a spa to skip.",
          "If you would rather not leave your hotel at all, our [hotel & home spa service](/contact/) brings the same standard to your room.",
        ],
      },
      {
        heading: "Timing a massage around a flight",
        paras: [
          "With under two hours to spare, choose a 45–60 minute head, neck & shoulder or full body session and skip the steam. With three to four hours, a 90-minute massage plus a shower is comfortable. On an overnight layover, a long session in the small hours is a far better use of the time than an airport bench. Always give us your departure time when you book — we plan backwards from it.",
        ],
      },
    ],
    takeaways: [
      "Hotel spas in Aerocity close by 9–10 PM; The Russian Spa Center is open 24 hours.",
      "Choose by technique: Russian or deep tissue for stiffness, Swedish or aromatherapy for sleep.",
      "Insist on a private room, fresh linen and a shower — wherever you book.",
      "Share your flight time when booking so the session ends with time to spare.",
    ],
  },

  faqs: [
    {
      q: "Is there a spa in Aerocity open 24 hours?",
      a: "Yes. The Russian Spa Center at Block-Asset No. 6, Aerocity is open 24 hours a day, 7 days a week, including public holidays. Most hotel spas in Aerocity close between 8 and 10 PM, so we are the usual choice for late arrivals and early departures.",
    },
    {
      q: "Where exactly is The Russian Spa Center?",
      a: "Block-Asset No. 6, Northern Access Road, Aerocity, New Delhi 110037 — inside the Aerocity hospitality district, a few minutes from JW Marriott, Pullman, Novotel, Andaz and Roseate House, a five-minute walk from Aerocity metro and about 10 minutes from IGI Terminal 3.",
    },
    {
      q: "What is the price of a body massage in Aerocity?",
      a: `${PRICE_SUMMARY} In-room hotel sessions and longer bookings are quoted on WhatsApp.`,
    },
    {
      q: "Do you provide spa service inside Aerocity hotels?",
      a: "Yes. Our hotel spa service sends a certified therapist to your room with a professional massage table, fresh linen and oils. Send your hotel name and preferred time on WhatsApp and we will confirm availability.",
    },
    {
      q: "Which massage is best after a long flight?",
      a: "A full body or Russian massage focused on the hips, lower back and calves works best after a long flight, because that is where hours of sitting cause stiffness and swelling. Add steam beforehand if you have time, and drink plenty of water afterwards.",
    },
    {
      q: "Do you have Russian therapists at the Aerocity spa?",
      a: "Our team includes Russian and Indian therapists, each specialising in their own techniques. Schedules vary, so if you would like a particular technique or therapist, mention it when you book and we will confirm who is available.",
    },
    {
      q: "Can I book a couple massage in Aerocity?",
      a: "Yes. Couple massage takes place in a private double room with two therapists working side by side, and each guest chooses their own massage and pressure. Book a few hours ahead, especially for weekend nights.",
    },
    {
      q: "How do you keep the spa hygienic?",
      a: "Every guest gets fresh linen and towels, massage tables are sanitised between sessions and oils are dispensed fresh for each treatment. Treatment rooms are private and closed, with a shower available before or after.",
    },
  ],

  geo: { lat: 28.5509, lng: 77.1215 },
  areaServedName: "Aerocity, New Delhi",
  containedIn: "New Delhi",
};
