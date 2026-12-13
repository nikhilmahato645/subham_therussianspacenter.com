/**
 * The treatment menu, shared by the home page and every location page.
 * Location pages add their own area-specific note on top of these, so the
 * description here stays generic and factual.
 */

export type ServiceId =
  | "full-body"
  | "russian"
  | "swedish"
  | "deep-tissue"
  | "thai"
  | "aromatherapy"
  | "hot-stone"
  | "couple"
  | "balinese"
  | "head-shoulder"
  | "body-scrub"
  | "hotel-home"
  | "steam";

export type Service = {
  id: ServiceId;
  name: string;
  /** Image key from app/lib/images.ts (maps to /public/images/imageN.webp). */
  image: string;
  imageAlt: string;
  duration: string;
  pressure: string;
  desc: string;
  bestFor: string;
};

export const SERVICES: Record<ServiceId, Service> = {
  "full-body": {
    id: "full-body",
    name: "Full Body Massage",
    image: "full-body-massage-relaxation",
    imageAlt: "Guest relaxing on a massage table during a full body massage",
    duration: "60 · 90 · 120 min",
    pressure: "Light to firm — your choice",
    desc: "Head-to-toe oil massage covering back, shoulders, arms, legs, feet and scalp. The most booked treatment on our menu and the right first choice if you are unsure what to book.",
    bestFor: "Stress, tiredness, a long day or a long flight",
  },
  russian: {
    id: "russian",
    name: "Russian Massage",
    image: "back-massage-mahipalpur",
    imageAlt: "Therapist's palms working firmly along a guest's back",
    duration: "60 · 90 min",
    pressure: "Medium to firm",
    desc: "The classical Russian school: stroking, kneading, friction and vibration worked in a set sequence to warm the muscles and lift circulation. Brisk and energising rather than sleepy.",
    bestFor: "Stiff muscles, poor circulation, gym and sports recovery",
  },
  swedish: {
    id: "swedish",
    name: "Swedish Massage",
    image: "swedish-massage-shoulders",
    imageAlt: "Gentle hand strokes across the shoulder blade during a Swedish massage",
    duration: "60 · 90 min",
    pressure: "Light to medium",
    desc: "Long, gliding strokes with light-to-medium pressure that settle the nervous system. Gentle enough for a first spa visit, thorough enough to leave the whole body loose.",
    bestFor: "Relaxation, sleep, first-time spa guests",
  },
  "deep-tissue": {
    id: "deep-tissue",
    name: "Deep Tissue Massage",
    image: "deep-tissue-massage-aerocity",
    imageAlt: "Slow, firm pressure on the upper back during a deep tissue massage",
    duration: "60 · 90 min",
    pressure: "Firm",
    desc: "Slow, deliberate pressure into the deeper layers of muscle to release knots in the neck, shoulders and lower back. Expect mild soreness for a day — that is the work settling in.",
    bestFor: "Desk-job stiffness, back pain, chronic knots",
  },
  thai: {
    id: "thai",
    name: "Thai Massage",
    image: "thai-stretching-massage",
    imageAlt: "Herbal compress pressed along the back, a traditional Thai spa technique",
    duration: "60 · 90 min",
    pressure: "Medium to firm",
    desc: "No oil and fully clothed. The therapist uses palms, thumbs and assisted yoga-style stretches along the body's energy lines. You leave lighter and more awake, not drowsy.",
    bestFor: "Flexibility, posture, guests who prefer no oil",
  },
  aromatherapy: {
    id: "aromatherapy",
    name: "Aromatherapy Massage",
    image: "aromatherapy-massage",
    imageAlt: "Amber essential oil bottles with pink and white flowers",
    duration: "60 · 90 min",
    pressure: "Light to medium",
    desc: "A slow, flowing massage with essential oils blended for the mood you want — lavender to calm, eucalyptus to clear the head, citrus to lift. As much for the mind as the muscles.",
    bestFor: "Anxiety, poor sleep, mental fatigue",
  },
  "hot-stone": {
    id: "hot-stone",
    name: "Hot Stone Therapy",
    image: "hot-stone-back-massage",
    imageAlt: "Therapist placing a heated basalt stone on a guest's back",
    duration: "75 · 90 min",
    pressure: "Medium",
    desc: "Smooth heated basalt stones are placed along the spine and used as an extension of the therapist's hands. The heat softens tight muscle so it releases with less pressure.",
    bestFor: "Deep tension, cold weather, chronic stiffness",
  },
  couple: {
    id: "couple",
    name: "Couple Massage",
    image: "couple-massage-aerocity",
    imageAlt: "Two rolled towels between lit candles, set for a couple's spa session",
    duration: "60 · 90 · 120 min",
    pressure: "Each guest chooses",
    desc: "Two therapists, one private double room, the same session timed side by side. Each of you picks your own massage style and pressure. Popular for anniversaries and birthdays.",
    bestFor: "Partners, friends, special occasions",
  },
  balinese: {
    id: "balinese",
    name: "Balinese Massage",
    image: "oil-massage-shoulders",
    imageAlt: "Glass carafes of massage oil surrounded by white flowers",
    duration: "60 · 90 min",
    pressure: "Medium",
    desc: "Acupressure, skin rolling and gentle stretches combined with warm oil — a fuller, more varied massage than Swedish, without the intensity of deep tissue.",
    bestFor: "A bit of everything, a varied full-body session",
  },
  "head-shoulder": {
    id: "head-shoulder",
    name: "Head, Neck & Shoulder",
    image: "head-massage-therapy",
    imageAlt: "Therapist massaging a guest's neck and shoulders",
    duration: "30 · 45 min",
    pressure: "Medium",
    desc: "Focused work on the scalp, neck and upper shoulders where screen time and stress collect. Short enough for a lunch break or a gap between meetings.",
    bestFor: "Screen fatigue, tension headaches, short gaps",
  },
  "body-scrub": {
    id: "body-scrub",
    name: "Body Scrub & Polish",
    image: "body-scrub-exfoliation",
    imageAlt: "Bowls of bath salts and scrub crystals on a blue surface",
    duration: "45 · 60 min",
    pressure: "Light",
    desc: "Full-body exfoliation that lifts dead skin and leaves it soft and even, followed by a light moisturising massage. Best booked before a massage or an event.",
    bestFor: "Dull skin, pre-wedding or pre-event glow",
  },
  "hotel-home": {
    id: "hotel-home",
    name: "Hotel & Home Spa",
    image: "home-spa-service",
    imageAlt: "Folded white towels stacked on a low spa bench",
    duration: "60 · 90 · 120 min",
    pressure: "Any style on the menu",
    desc: "A certified therapist comes to your hotel room or home with a professional massage table, fresh linen and oils. Share your location on WhatsApp to check availability.",
    bestFor: "Hotel guests, late arrivals, guests who prefer not to travel",
  },
  steam: {
    id: "steam",
    name: "Steam, Sauna & Jacuzzi",
    image: "jacuzzi-hydrotherapy",
    imageAlt: "Indoor jacuzzi in a wood-panelled spa room",
    duration: "Add-on to any massage",
    pressure: "—",
    desc: "Warm up before your massage or unwind after it. Steam opens the pores and loosens muscles so the massage goes deeper. Ask which facilities are available with your booking.",
    bestFor: "Detox, muscle warm-up, a longer spa visit",
  },
};

/** The eight treatments shown in grids by default. */
export const CORE_SERVICES: ServiceId[] = [
  "full-body",
  "russian",
  "swedish",
  "deep-tissue",
  "thai",
  "aromatherapy",
  "hot-stone",
  "couple",
];

/**
 * Published prices, as listed on the old site's price page
 * (/pricings-spa-in-aerocity/). Change them here and every page and the
 * structured data follow. Keep this list honest — the price you publish is
 * the price a guest will hold you to.
 */
export type PriceItem = { name: string; duration: string; price: number; note: string };

export const PRICE_LIST: PriceItem[] = [
  { name: "Aromatherapy Massage", duration: "60 min", price: 11999, note: "Essential-oil massage, private room" },
  { name: "Full Body Massage", duration: "60 min", price: 12999, note: "Our most booked treatment" },
  { name: "Thai Massage", duration: "60 min", price: 13999, note: "No oil, assisted stretching" },
  { name: "Swedish Massage", duration: "60 min", price: 14999, note: "Classic relaxation massage" },
];

export const FIRST_VISIT_OFFER = {
  price: 9999,
  label: "First-visit offer",
  note: "Up to 25% off your first session. Mention the offer when you book.",
};

export const formatINR = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const PRICE_INCLUDES = [
  "Private treatment room",
  "Fresh linen and towels for every guest",
  "Premium massage oils",
  "Shower before or after",
  "Certified therapist",
  "No night surcharge",
];

/* ===========================================================================
   Reviews — real Google reviews from the business's Google Business Profile,
   as displayed on the old site. Do not add reviews that were not genuinely
   left by a guest: fabricated testimonials breach Google's policies and
   consumer-protection rules.
   ========================================================================= */

export type Review = { text: string; author: string };

export const REVIEWS: Review[] = [
  {
    text: "Had a peaceful time at Aerocity Spa, Mahipalpur. The service quality was excellent and very professional. Perfect place to unwind after a long day.",
    author: "MG Scar",
  },
  {
    text: "Booked the couple's massage and it was totally worth it! Calm vibes and skilled therapists made it a wonderful experience.",
    author: "Aditya Gupta",
  },
  {
    text: "Aerocity Spa offers great service in a clean, relaxing setting. Their team is skilled and polite throughout. Highly recommend for a refreshing spa day.",
    author: "Londa Gamer",
  },
  {
    text: "Great service at a decent price. Staff were very sweet and welcoming. Had an amazing time there, would love to visit again.",
    author: "A. M.",
  },
  {
    text: "Lovely ambiance and soothing music made it a perfect self-care day. Highly recommended.",
    author: "Pranav Koli",
  },
  {
    text: "Felt completely refreshed after my visit. Definitely coming back for another session!",
    author: "Saurav Jha",
  },
];

/**
 * One-sentence price summary for FAQ answers, built from the list above so
 * copy can never quote a price the price table does not show.
 */
const [cheapest, second] = [...PRICE_LIST].sort((a, b) => a.price - b.price);
const minutes = (d: string) => d.replace(/\s*min$/, "-minute");
export const PRICE_SUMMARY = `Our published rates start at ${formatINR(cheapest.price)} for a ${minutes(cheapest.duration)} ${cheapest.name.toLowerCase()} and ${formatINR(second.price)} for a ${minutes(second.duration)} ${second.name.toLowerCase()}, with a first-visit offer from ${formatINR(FIRST_VISIT_OFFER.price)}.`;
