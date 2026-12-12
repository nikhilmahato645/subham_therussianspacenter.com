import type { LocationContent } from "../lib/location";
import { PRICE_SUMMARY } from "../lib/services";

/**
 * Gurgaon (Gurugram): 20–25 minutes up NH-48. Angle: corporate desk bodies
 * and gym-trained bodies, and a spa that is open after Gurgaon's late
 * finishes. Slug uses "gurgaon" — the spelling people search far more often —
 * while the copy uses both names. Replaces the old
 * /russian-spa-in-gurgaon-spa-in-aerocity/ page (301-redirected here).
 */
export const GURGAON: LocationContent = {
  path: "/spa-in-gurgaon/",
  areaName: "Gurgaon",
  breadcrumb: "Spa in Gurgaon",

  seo: {
    title: "Spa in Gurgaon | Best Body Massage & Russian Spa, Gurugram 24x7",
    description:
      "Best spa for Gurgaon, 20 min up NH-48: deep tissue, Russian, Thai & full body massage in private rooms, plus home spa in Gurugram. Open 24 hours.",
    ogTitle: "Spa in Gurgaon (Gurugram) — Body Massage & Russian Spa, Open 24 Hours",
    ogDescription:
      "Twenty minutes from Cyber City: recovery massage for desk-bound and gym-trained bodies, open long after Gurgaon closes. Home spa in Gurugram too.",
    keywords: [
      "spa in gurgaon",
      "best spa in gurgaon",
      "body massage in gurgaon",
      "best body massage in gurgaon",
      "russian spa in gurgaon",
      "spa in gurugram",
      "body massage in gurugram",
      "full body massage gurgaon",
      "spa near cyber city",
      "home spa gurgaon",
    ],
  },

  hero: {
    eyebrow: "20–25 min from Cyber City via NH-48 · Open 24×7",
    h1Lead: "Best Spa & Body Massage in",
    h1Highlight: "Gurgaon",
    h1Tail: " (Gurugram)",
    lead: [
      "Gurgaon works late, trains hard and sits for hours in between. The Russian Spa Center is twenty minutes up NH-48 from Cyber City — a professional day spa with private rooms and certified therapists, open long after the city's spas have closed.",
      "Prefer to stay in Gurugram? Book a home spa visit and a therapist comes to you with a table, linen and oils.",
    ],
    image: "body-massage-for-men",
    imageAlt: "Deep tissue body massage for Gurgaon professionals",
    facts: [
      { value: "20–25 min", label: "From Cyber City" },
      { value: "24×7", label: "After any late finish" },
      { value: "Deep", label: "Tissue & sports focus" },
      { value: "Home", label: "Spa in Gurugram" },
    ],
  },

  quickAnswer: {
    q: "Where can I get the best body massage near Gurgaon late at night?",
    a: "The Russian Spa Center is a 24-hour day spa about 20–25 minutes from Cyber City via NH-48. It offers deep tissue, Russian, Thai and full body massage in private rooms with certified therapists, at the same rate at any hour, and home spa visits in Gurugram on request.",
  },

  intro: {
    eyebrow: "Spa in Gurgaon",
    title: "The spa Gurgaon drives to after hours",
    paras: [
      "Gurgaon's working day does not end at six. Calls with other time zones run past midnight, gyms stay busy until late, and by the time most professionals are free, the spas around Golf Course Road and MG Road have closed their doors. That is the gap The Russian Spa Center fills.",
      "We are at Block-Asset No. 6, Aerocity — straight up NH-48 from Gurugram, past Shiv Murti, and twenty to twenty-five minutes from Cyber City outside the peak. After 10 PM the drive is quick and the spa is quiet: a private room, fresh linen, a shower and a therapist who asks where it hurts before starting.",
      "And if a drive is the last thing you want after a long day, our home spa service brings the same massage to your apartment in Gurugram.",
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
      desc: "Deep tissue, Russian and Thai specialists for desk posture, lifting and running.",
    },
    {
      icon: "route",
      title: "One straight drive on NH-48",
      desc: "Twenty to twenty-five minutes from Cyber City; easy parking in the Aerocity district.",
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
      "Most body massage requests from Gurgaon fall into two groups. The first is the desk body: shoulders rolled forward, a stiff neck from screens, a tight lower back from hours in a chair and a commute on top. The second is the gym body: sore legs, tight hips and shoulders from lifting, running or a weekend of sport. Each needs a different massage.",
      "For the desk body, deep tissue or a head, neck & shoulder session works into the knots that build up across the upper back. For the gym body, Russian massage — firm, brisk and focused on circulation — speeds recovery, while Thai massage adds assisted stretching for tight hips and hamstrings. If you just want to switch off, a full body massage or aromatherapy will do exactly that.",
      "All sessions are 60, 90 or 120 minutes, in a private room, at the same price whether you arrive at 7 PM or 2 AM.",
    ],
    points: [
      {
        title: "For the desk body",
        text: "Deep tissue or head, neck & shoulder massage for screen posture and tension headaches.",
      },
      {
        title: "For the gym body",
        text: "Russian massage for recovery, or Thai for assisted stretching of hips and hamstrings.",
      },
      {
        title: "For a real switch-off",
        text: "Full body or aromatherapy massage at light-to-medium pressure, then a shower.",
      },
      {
        title: "For two",
        text: "Couple massage in a private double room — an easy weekend plan up the highway.",
      },
    ],
  },

  treatmentsTitle: "Massage treatments Gurgaon guests book most",
  treatmentsIntro:
    "Available at our Aerocity spa, 20–25 minutes from Cyber City — and as a home spa visit in Gurugram for most treatments.",
  treatments: [
    {
      id: "deep-tissue",
      note: "The Gurgaon favourite: slow, firm pressure into the upper back, neck and lower back that long screen days leave locked up.",
    },
    {
      id: "russian",
      note: "Classical Russian technique with brisk kneading and friction — ideal after heavy training or a long run.",
    },
    {
      id: "thai",
      note: "Clothed and oil-free with assisted stretches for tight hips, hamstrings and shoulders. You leave more mobile, not sleepy.",
    },
    {
      id: "full-body",
      note: "A complete warm-oil massage at your chosen pressure — the best all-round reset after a long week.",
    },
    {
      id: "head-shoulder",
      note: "Thirty to forty-five minutes on the scalp, neck and shoulders — for screen fatigue and tension headaches.",
    },
    {
      id: "hot-stone",
      note: "Heat from basalt stones loosens muscles before the therapist works on them — great for chronic stiffness.",
    },
    {
      id: "couple",
      note: "Two therapists, one private double room, side by side. Worth the drive for an anniversary or birthday.",
    },
    {
      id: "hotel-home",
      note: "Home spa in Gurugram: a certified therapist arrives with a professional table, fresh linen and oils.",
    },
  ],

  russianSpa: {
    eyebrow: "Russian spa in Gurgaon",
    title: "Looking for a Russian spa in Gurgaon?",
    paras: [
      "A genuine Russian spa is defined by its massage. Russian massage was developed in sports and clinical practice: firm stroking, kneading, friction, percussion and vibration in a deliberate order, aimed at circulation and muscle recovery. For Gurgaon's runners, cyclists and gym regulars it is often a better fit than a soft relaxation massage.",
      "At The Russian Spa Center, Russian and Indian therapists each work in the technique they are trained in, and you get exactly the treatment on the menu at the published price. Mention a preference for a Russian therapist when booking and we will confirm who is available that evening.",
      "Coming in from the highway? Our [Spa in Aerocity](/spa-in-aerocity/) page has directions and travel times from the hotels and metro.",
    ],
    image: "thai-stretching-massage",
    imageAlt: "Recovery massage with assisted stretching for Gurgaon guests",
  },

  nearby: {
    title: "Travel times from Gurgaon (Gurugram)",
    intro: "Approximate times by road to Block-Asset No. 6, Aerocity via NH-48. Evenings between 6 and 9 PM can add 15–20 minutes.",
    rows: [
      { place: "Ambience Mall / NH-48 border", time: "12–15 min", note: "Straight up NH-48" },
      { place: "Udyog Vihar", time: "15–20 min", note: "Via NH-48" },
      { place: "DLF Cyber City", time: "20–25 min", note: "Via NH-48, past Shiv Murti" },
      { place: "IFFCO Chowk / MG Road", time: "25–30 min", note: "Via NH-48" },
      { place: "DLF Phases 1–3", time: "25–30 min", note: "Via NH-48" },
      { place: "Golf Course Road", time: "30–35 min", note: "Quicker after 10 PM" },
      { place: "Sector 29 / Leisure Valley", time: "25–30 min", note: "Via NH-48" },
      { place: "Sohna Road", time: "35–45 min", note: "Home spa may be easier" },
    ],
  },

  gettingHere: [
    {
      icon: "car",
      title: "Drive up NH-48",
      desc: "Head towards Delhi on NH-48, take the Aerocity exit after Mahipalpur and ask for Block-Asset No. 6. Parking is easy in the hospitality district.",
    },
    {
      icon: "metro",
      title: "Why most guests drive",
      desc: "There is no direct metro from Gurgaon to Aerocity, so most Gurgaon guests drive or take a cab — late at night it is a quick, clear run.",
    },
    {
      icon: "home",
      title: "Home spa in Gurugram",
      desc: "Book a home visit and a therapist comes to your apartment with a table, linen and oils. WhatsApp your sector to check availability.",
    },
  ],

  guide: {
    eyebrow: "Gurgaon spa guide",
    title: "Deep tissue, Russian or Thai? Choosing a massage for a Gurgaon week",
    standfirst:
      "Gurgaon bodies tend to arrive with one of two problems: too much sitting or too much training. The right massage depends on which — and on what you need to do the next morning.",
    sections: [
      {
        heading: "If you sit all day",
        paras: [
          "Hours at a desk shorten the chest and hip muscles and overload the upper back and neck. Deep tissue massage is the most effective fix: slow, firm pressure along the shoulder blades, neck and lower back. Expect to feel a little tender the next day — drink water and the stiffness eases quickly. If deep pressure is not for you, a full body massage with extra time on the back is the gentler route.",
        ],
      },
      {
        heading: "If you train hard",
        paras: [
          "After heavy lifting, long runs or a weekend of football, muscles are tight and full of fatigue. Russian massage — brisk kneading, friction and percussion — lifts circulation and helps them recover. Thai massage adds assisted stretches for hips, hamstrings and shoulders. Leave a day between a hard session and a deep massage if you can.",
        ],
      },
      {
        heading: "If you just need to switch off",
        paras: [
          "Choose a full body or aromatherapy massage at light-to-medium pressure and book it late. The drive back down NH-48 after midnight is clear, and you will sleep well. Couples can book a side-by-side session in a private double room.",
        ],
      },
      {
        heading: "Drive in or book a home visit?",
        paras: [
          "Drive in for the full setting — a quiet private room, a shower and, where available, steam before the massage. Book a [home spa visit](/contact/) when the day has been too long for another drive. Either way, the therapist, technique and pressure are the same. Not sure which treatment fits? Our full [treatment menu](/#services) explains each one.",
        ],
      },
    ],
    takeaways: [
      "Desk body: deep tissue or head, neck & shoulder massage.",
      "Gym body: Russian massage for recovery, Thai for mobility.",
      "Aerocity is 20–25 minutes from Cyber City via NH-48 and open 24 hours.",
      "Home spa visits are available in Gurugram — WhatsApp your sector.",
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
      q: "Do you offer home spa service in Gurugram?",
      a: "Yes. A certified therapist can visit your home in Gurugram with a professional massage table, fresh linen and oils. Send your sector and preferred time on WhatsApp to check availability.",
    },
    {
      q: "Which massage is best for desk workers?",
      a: "Deep tissue massage is usually best for desk workers, because it releases the tight muscles across the upper back, neck and lower back that long hours of sitting create. A head, neck & shoulder session is a shorter alternative.",
    },
    {
      q: "Which massage is best after the gym?",
      a: "Russian massage is excellent after training because its brisk kneading and friction increase circulation and help tired muscles recover. Thai massage is a good alternative if you want assisted stretching for tight hips and hamstrings.",
    },
    {
      q: "Is there a Russian spa in Gurgaon?",
      a: "The Russian Spa Center offers genuine Russian massage 20–25 minutes from Cyber City, open 24 hours. Our team includes Russian and Indian therapists; mention a preference when you book and we will confirm availability.",
    },
  ],

  geo: { lat: 28.4595, lng: 77.0266 },
  areaServedName: "Gurugram, Haryana",
  containedIn: "Gurugram",
};
