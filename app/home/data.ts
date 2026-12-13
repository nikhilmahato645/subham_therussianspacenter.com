import { imagePath } from "../lib/images";
import type { IconKey } from "../components/Icon";
import type { Faq } from "../lib/site";
import { PRICE_SUMMARY, SERVICES, type ServiceId } from "../lib/services";
import { BANNER, CARD, CHOOSE, GALLERY, HERO, type HomePhoto } from "./media";

/** Home-page copy. Kept out of the component so it can be edited without touching markup. */

export const HOTELS_NEARBY = [
  "JW Marriott Aerocity",
  "Pullman New Delhi",
  "Novotel Aerocity",
  "Andaz Delhi",
  "Roseate House",
  "Holiday Inn Aerocity",
  "Lemon Tree Premier",
  "ibis Aerocity",
  "Aloft Aerocity",
  "Red Fox Aerocity",
  "Worldmark 1 · 2 · 3",
  "IGI Airport T3",
];

export const WHY_US: { icon: IconKey; title: string; desc: string }[] = [
  {
    icon: "badge",
    title: "Certified Russian & Indian therapists",
    desc: "Trained in classical Russian, Swedish, Thai and deep-tissue technique. Tell us the pressure you like and it is noted for your next visit.",
  },
  {
    icon: "lock",
    title: "Private rooms, total discretion",
    desc: "Every session is in a private, closed treatment room. Single and couple rooms, a shower, and nobody walking through.",
  },
  {
    icon: "shield",
    title: "Hygiene you can see",
    desc: "Fresh linen and towels for every guest, tables sanitised between sessions, fresh oils. Ask to see the room before you start.",
  },
  {
    icon: "moon",
    title: "Open 24 × 7 × 365",
    desc: "Landed at 2 AM? Finishing a late shift? Book any hour, including Sundays and public holidays, with no night surcharge.",
  },
  {
    icon: "plane",
    title: "10 minutes from IGI Airport",
    desc: "At Asset No. 6, Aerocity — walking distance from the hotel strip and a short ride from Terminal 3, Mahipalpur and NH-48.",
  },
  {
    icon: "home",
    title: "Hotel & home spa visits",
    desc: "Prefer not to travel? A therapist comes to your hotel room or home with a massage table, linen and oils.",
  },
];

export const STEPS = [
  {
    title: "Choose your treatment",
    text: "Pick a massage from the menu — or tell us how you feel and we will suggest one. Full body massage is the safe first choice.",
  },
  {
    title: "Message or call with a time",
    text: "WhatsApp or call us with your preferred slot. We confirm within minutes, any time of day or night.",
  },
  {
    title: "Arrive, or we come to you",
    text: "Visit us at Aerocity, Asset No. 6 — or book a hotel or home visit and your therapist arrives with everything needed.",
  },
];

export const GUIDE = [
  {
    heading: "Spa in Mahipalpur and Aerocity: Delhi's spa district",
    paras: [
      "Aerocity sits between IGI Airport and NH-48, so it serves two very different guests: travellers coming off long flights and Delhi residents who want a quieter, more upmarket spa than the city centre offers. Hotel spas here close by 9 or 10 PM. [The Russian Spa Center](/spa-in-aerocity/) stays open around the clock, which is why most of our bookings happen after dinner and long after midnight.",
      "For a spa in Mahipalpur, we are just across NH-48 — guests from Mahipalpur's hotels and guest houses come in for a body massage or Russian massage at any hour. We are also two metro stops from [Dwarka](/spa-in-dwarka/) on the Airport Express Line, and about twenty minutes from [Gurgaon](/spa-in-gurgaon/) up NH-48 — central enough that guests from across [Delhi](/spa-in-delhi/) make the trip.",
    ],
  },
  {
    heading: "What is a Russian spa?",
    paras: [
      "\"Russian spa\" covers two traditions. The first is Russian massage — a structured, medically-rooted technique built on stroking, kneading, friction and vibration, developed for athletes and still used in sports recovery. It is brisker than Swedish massage and focuses on circulation and muscle tone. The second is the banya, the steam-bath culture of heat followed by cooling. A Russian spa session at Aerocity usually means a Russian massage, often paired with steam.",
    ],
  },
  {
    heading: "How to choose the right massage",
    paras: [
      "For relaxation and a first visit, choose Swedish or aromatherapy. For knots, back pain or a desk-bound week, choose deep tissue. If you would rather keep your clothes on and stretch, choose Thai. If you are stiff from a flight or the gym, choose Russian massage. Not sure? Book a full body massage and tell your therapist what feels tight — they will adjust as they go.",
    ],
  },
  {
    heading: "What a good spa session should include",
    paras: [
      "A private room, clean linen opened in front of you, a short consultation about pressure and problem areas, and a shower afterwards. You should never feel rushed, and you should always be able to stop or change pressure. If a spa cannot show you the room first, choose another spa.",
    ],
  },
];

export const HOME_FAQS: Faq[] = [
  {
    q: "Which is the best Russian spa in Mahipalpur?",
    a: "The Russian Spa Center serves Mahipalpur and Aerocity with Russian massage, full body massage and couple spa, delivered by certified Russian and Indian therapists in private rooms. It is open 24 hours, minutes from the Mahipalpur hotels and IGI Airport.",
  },
  {
    q: "Where can I get the best body massage in Mahipalpur?",
    a: "At The Russian Spa Center you can book a full body, Swedish, deep tissue, Thai or aromatherapy massage in a private room, any time of day or night. Guests staying in Mahipalpur can also book a [hotel or home visit](/#hotel-home-spa).",
  },
  {
    q: "Is there a Russian spa in Aerocity?",
    a: "Yes. The Russian Spa Center offers Russian massage and Russian spa treatments for guests at the Aerocity hotels and Worldmark offices, open 24 hours. See our [spa in Aerocity](/spa-in-aerocity/) page.",
  },
  {
    q: "Is The Russian Spa Center open 24 hours?",
    a: "Yes. We are open 24 hours a day, 7 days a week, including Sundays and public holidays. There is no night surcharge — a 2 AM session costs the same as one at 2 PM.",
  },
  {
    q: "What is the price of a body massage in Mahipalpur and Aerocity?",
    a: `${PRICE_SUMMARY} See the full [price list](/#pricing) or WhatsApp us for the current rate card.`,
  },
  {
    q: "What is a Russian massage?",
    a: "Russian massage is a classical technique using stroking, kneading, friction and vibration in a set sequence to warm muscles and improve circulation. It is firmer and more energising than Swedish massage and is popular for stiffness after flights, long drives and gym training.",
  },
  {
    q: "How far is the spa from IGI Airport?",
    a: "About 10 minutes by road from Terminal 3 and 15–20 minutes from Terminal 1, traffic permitting. Aerocity Metro Station on the Airport Express Line is a short walk away.",
  },
  {
    q: "Do you offer hotel and home spa services?",
    a: "Yes. A certified therapist can visit your hotel room or home with a massage table, fresh linen and oils. Send your location on WhatsApp to check availability and the rate for your area.",
  },
  {
    q: "Do you offer couple massage?",
    a: "Yes. Couple massage takes place in a private double room with two therapists working side by side. Each guest chooses their own massage style and pressure. Booking a few hours ahead is recommended.",
  },
  {
    q: "Do I need an appointment, or can I walk in?",
    a: "Walk-ins are welcome, but a quick WhatsApp message or call guarantees a room and your preferred therapist, especially between 8 PM and 1 AM and on weekends.",
  },
  {
    q: "Which payment methods do you accept?",
    a: "Cash, UPI, and debit or credit cards. Prices are confirmed before your session starts, so there are no surprises at the end.",
  },
];

/* ===========================================================================
   Razorpay-style home sections
   ========================================================================= */

/** A photo the client already owns, from /public/images (640px variant). */
const own = (name: string, alt: string): HomePhoto => ({ src: imagePath(name), alt, w: 640, h: 427 });

/* ---- Hero: three photos shown right under the heading ---- */
/** The 20 photos on the hero carousel: slots image1–image20 (see app/lib/images.ts). */
export const HERO_PHOTOS: HomePhoto[] = [
  ...Object.values(HERO),
  ...Object.values(BANNER),
  ...Object.values(CARD),
  ...Object.values(CHOOSE),
  GALLERY[0],
  GALLERY[1],
];

/* ---- Dark banner carousel ---- */
export type BannerSlide = {
  photo: HomePhoto;
  title: string;
  text: string;
  href: string;
  ui: { title: string; rows: [string, string][] };
};

export const BANNERS: BannerSlide[] = [
  {
    photo: BANNER.hotel,
    title: "Hotel & home spa across Delhi NCR.",
    text: "A certified therapist comes to your hotel room or home with a massage table, fresh linen and oils.",
    href: "#hotel-home-spa",
    ui: { title: "Visit request", rows: [["Where", "Hotel room, Aerocity"], ["Treatment", "Full body · 90 min"], ["Status", "Confirmed on WhatsApp"]] },
  },
  {
    photo: BANNER.russian,
    title: "Russian massage by certified therapists.",
    text: "Stroking, kneading, friction and vibration in the classical sequence — brisk, warming and deeply restoring.",
    href: "#russian-spa",
    ui: { title: "Russian Massage", rows: [["Duration", "60 · 90 min"], ["Pressure", "Medium to firm"], ["Best for", "Stiffness after flights"]] },
  },
  {
    photo: BANNER.night,
    title: "Landed late? We're open all night.",
    text: "Ten minutes from Terminal 3. Walk in at 2 AM and pay the same rate as at 2 PM.",
    href: "/spa-in-aerocity/",
    ui: { title: "Open now", rows: [["Hours", "24 hours · 365 days"], ["From T3", "About 10 minutes"], ["Night surcharge", "None"]] },
  },
];

/* ---- Treatment tabs: sticky tab bar over stacked panels ---- */
export type TabCard = {
  title: string;
  tag: string;
  text: string;
  meta: string;
  photo: HomePhoto;
  /** WhatsApp message pre-filled by the card's Book link. */
  ask: string;
};
export type TabPanel = {
  id: string;
  tab: string;
  title: string;
  intro: string;
  /** Razorpay-style sub-tab row — here, internal links to the location pages. */
  links: { label: string; href: string }[];
  cards: TabCard[];
};

const svcCard = (id: ServiceId, tag: string, text: string, photo?: HomePhoto): TabCard => {
  const v = SERVICES[id];
  return {
    title: v.name,
    tag,
    text,
    meta: v.duration,
    photo: photo ?? own(v.image, v.imageAlt),
    ask: `Hi The Russian Spa Center, I'd like to book a ${v.name}.`,
  };
};

export const TAB_PANELS: TabPanel[] = [
  {
    id: "body-massage",
    tab: "Body Massage",
    title: "Body massage in Mahipalpur & Aerocity",
    intro: "From a gentle Swedish to a firm deep tissue — every body massage happens in a private room, at exactly the pressure you ask for.",
    links: [
      { label: "in Aerocity", href: "/spa-in-aerocity/" },
      { label: "in Dwarka", href: "/spa-in-dwarka/" },
      { label: "in Delhi", href: "/spa-in-delhi/" },
      { label: "in Gurgaon", href: "/spa-in-gurgaon/" },
    ],
    cards: [
      svcCard("full-body", "Most booked", "Head-to-toe oil massage — back, shoulders, arms, legs, feet and scalp. The safe first choice."),
      svcCard("swedish", "First visit", "Long, gliding strokes at light-to-medium pressure that settle the whole nervous system."),
      svcCard("deep-tissue", "Firm pressure", "Slow, deliberate work into the knots that desk jobs and long drives leave behind."),
      svcCard("aromatherapy", "Calming", "Essential oils blended for your mood — lavender to calm, citrus to lift.", CARD.aromatherapy),
      svcCard("balinese", "Warm oil", "Acupressure, skin rolling and gentle stretches with warm oil — a varied full-body session."),
      svcCard("head-shoulder", "Quick reset", "Scalp, neck and upper shoulders, where screen time and stress collect.", CARD.head),
    ],
  },
  {
    id: "russian-spa",
    tab: "Russian Spa",
    title: "Russian spa in Mahipalpur & Aerocity",
    intro: "The classical Russian school of massage, plus heat and polish — the treatments that brought most of our regulars through the door.",
    links: [
      { label: "Russian spa in Aerocity", href: "/spa-in-aerocity/" },
      { label: "in Delhi", href: "/spa-in-delhi/" },
      { label: "in Gurgaon", href: "/spa-in-gurgaon/" },
    ],
    cards: [
      svcCard("russian", "Signature", "Stroking, kneading, friction and vibration in a set sequence — brisk and energising."),
      svcCard("thai", "No oil", "Fully clothed, with palms, thumbs and assisted yoga-style stretches."),
      svcCard("body-scrub", "Skin glow", "Full-body exfoliation followed by a light moisturising massage.", CARD.scrub),
      svcCard("steam", "Add-on", "Warm up before your massage or unwind after it, so the massage goes deeper."),
    ],
  },
  {
    id: "couple-spa",
    tab: "Couple & Luxury",
    title: "Couple & luxury spa in Aerocity",
    intro: "Private double rooms, two therapists side by side and unhurried treatments for anniversaries, birthdays and long-overdue time off.",
    links: [
      { label: "Our spa in Aerocity", href: "/spa-in-aerocity/" },
      { label: "About us", href: "/about/" },
    ],
    cards: [
      svcCard("couple", "For two", "Two therapists, one private double room — each of you picks your own style and pressure."),
      svcCard("hot-stone", "Heat therapy", "Smooth heated basalt stones soften tight muscle so it releases with less pressure.", CARD.hotStone),
      {
        title: "Private Rooms",
        tag: "Every session",
        text: "Single and double rooms with fresh linen, soft light and a shower. Ask to see the room first.",
        meta: "Included with every booking",
        photo: own("luxury-spa-suite-aerocity", "Folded orange towel with an orchid and smooth pebbles"),
        ask: "Hi The Russian Spa Center, can I see your rooms and book a session?",
      },
    ],
  },
  {
    id: "hotel-home-spa",
    tab: "Hotel & Home Spa",
    title: "Hotel & home spa in Delhi NCR",
    intro: "Prefer not to travel? A certified therapist comes to your hotel room or home with a professional table, fresh linen and oils.",
    links: [
      { label: "Hotel spa in Aerocity", href: "/spa-in-aerocity/" },
      { label: "Home spa in Dwarka", href: "/spa-in-dwarka/" },
      { label: "Home spa in Gurgaon", href: "/spa-in-gurgaon/" },
    ],
    cards: [
      svcCard("hotel-home", "Hotel room", "In-room massage for guests at the Aerocity hotels — share your hotel name on WhatsApp.", CARD.hotelRoom),
      {
        title: "Home Spa Visit",
        tag: "At home",
        text: "A full spa session in your own living room, with everything the therapist needs brought along.",
        meta: SERVICES["hotel-home"].duration,
        photo: own("home-spa-service", "Folded white towels stacked on a low spa bench"),
        ask: "Hi The Russian Spa Center, I'd like to book a home spa visit.",
      },
      {
        title: "Late-Night Massage",
        tag: "24 × 7",
        text: "Landed at 2 AM or flying out at dawn? The spa is open around the clock — ask about late visits too.",
        meta: "Any hour, no night surcharge",
        photo: CARD.lateNight,
        ask: "Hi The Russian Spa Center, I'd like to book a late-night massage.",
      },
    ],
  },
];

/* ---- "Which massage is right for you?" ---- */
export type ChooserItem = { id: string; icon: IconKey; feel: string; pick: ServiceId; why: string; photo: HomePhoto };

export const CHOOSER: ChooserItem[] = [
  {
    id: "stress",
    icon: "leaf",
    feel: "I'm stressed and can't switch off",
    pick: "aromatherapy",
    why: "Slow, flowing strokes and essential oils chosen for your mood calm the nervous system. Many guests drift off on the table.",
    photo: CHOOSE.stress,
  },
  {
    id: "back",
    icon: "activity",
    feel: "My back and shoulders are stiff",
    pick: "deep-tissue",
    why: "Slow, deliberate pressure works into the knots that desk work and long drives leave in the neck, shoulders and lower back.",
    photo: CHOOSE.back,
  },
  {
    id: "flight",
    icon: "plane",
    feel: "I've just got off a long flight",
    pick: "russian",
    why: "Brisk Russian technique lifts circulation in heavy legs and a stiff back, so you leave lighter rather than drowsy.",
    photo: CHOOSE.flight,
  },
  {
    id: "legs",
    icon: "feet",
    feel: "My legs and feet are tired",
    pick: "full-body",
    why: "A full body massage spends real time on calves and feet. Tell your therapist and they will focus there.",
    photo: CHOOSE.legs,
  },
  {
    id: "glow",
    icon: "sparkles",
    feel: "I want soft, glowing skin",
    pick: "body-scrub",
    why: "Exfoliation lifts dull skin and a light moisturising massage follows — ideal before a wedding or an event.",
    photo: CHOOSE.glow,
  },
  {
    id: "gym",
    icon: "dumbbell",
    feel: "My muscles are sore from training",
    pick: "hot-stone",
    why: "Heat from smooth basalt stones softens tight muscle so it lets go with less pressure — kinder on sore tissue.",
    photo: CHOOSE.muscles,
  },
  {
    id: "couple",
    icon: "couple",
    feel: "I'm coming with my partner",
    pick: "couple",
    why: "Two therapists, one private double room, side-by-side sessions — and each of you chooses your own style and pressure.",
    photo: own("couple-massage-aerocity", "Two rolled towels between lit candles, set for a couple's spa session"),
  },
];
