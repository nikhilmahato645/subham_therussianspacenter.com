/**
 * Every photo on the site is one numbered file: /public/images/image1.webp …
 * /public/images/image51.webp. All are CC0 (public domain) stock photos —
 * source, creator and original page for each are listed in IMAGE-CREDITS.md.
 *
 * TO CHANGE A PHOTO: overwrite /public/images/imageN.webp with your own photo,
 * keeping the same file name, then update its alt text (it describes what the
 * photo shows) and its row in IMAGE-CREDITS.md.
 *
 * The list below says which number is used where, and the shape that fits
 * best. Code refers to photos by these readable keys, never by number, so
 * moving a photo to a different slot is a one-line change here.
 *
 * Location pages also reuse home-page photos for their "Russian spa"
 * section: 1 Aerocity, 2 Dwarka, 3 Uttam Nagar, 5 Delhi, 14 Vasant Kunj,
 * 18 Gurgaon. Change those alts in each location data.ts file.
 */

const SLOTS = [
  // ---- Home page: hero (3 photos under the heading) — 4:3 landscape ----
  "hero-russian-spa-aerocity", // 1
  "hero-body-massage-aerocity", // 2
  "hero-relaxing-spa-delhi", // 3

  // ---- Home page: dark banner carousel — 4:3 landscape ----
  "banner-hotel-home-spa", // 4
  "banner-russian-massage-therapist", // 5
  "banner-late-night-spa", // 6

  // ---- Home page: treatment cards — 4:3 landscape ----
  "card-aromatherapy-massage", // 7
  "card-head-massage", // 8
  "card-hot-stone-therapy", // 9
  "card-body-scrub", // 10
  "card-hotel-room-spa", // 11
  "card-late-night-massage", // 12

  // ---- Home page: "Which massage is right for you?" — 4:3 landscape ----
  "choose-stress-relief", // 13
  "choose-back-pain", // 14
  "choose-after-flight", // 15
  "choose-tired-legs", // 16
  "choose-skin-glow", // 17
  "choose-sore-muscles", // 18

  // ---- Home page: photo gallery strip — 3:4 portrait ----
  "gallery-relaxing-massage", // 19
  "gallery-spa-facial-towel", // 20
  "gallery-candle-massage", // 21
  "gallery-face-mask-relax", // 22
  "gallery-aromatherapy-oils", // 23
  "gallery-face-massage", // 24
  "gallery-towel-wrap", // 25
  "gallery-head-massage", // 26
  "gallery-face-mask-profile", // 27

  // ---- Home page: "How it works" room photo + 4-photo collage — 3:2 landscape ----
  "spa-treatment-room-delhi", // 28  (also: Spa in Delhi page, location cards)
  "spa-lounge-robe", // 29
  "hot-stones-candles", // 30
  "spa-candle-relaxation", // 31
  "couple-massage-aerocity", // 32  (also: Couple Massage service card)

  // ---- Treatment / service cards (home + location pages) — 3:2 landscape ----
  "full-body-massage-relaxation", // 33  Full Body Massage
  "back-massage-mahipalpur", // 34  Russian Massage
  "swedish-massage-shoulders", // 35  Swedish Massage
  "deep-tissue-massage-aerocity", // 36  Deep Tissue Massage
  "thai-stretching-massage", // 37  Thai Massage
  "aromatherapy-massage", // 38  Aromatherapy Massage
  "hot-stone-back-massage", // 39  Hot Stone Therapy
  "oil-massage-shoulders", // 40  Balinese Massage
  "head-massage-therapy", // 41  Head, Neck & Shoulder
  "body-scrub-exfoliation", // 42  Body Scrub & Polish
  "home-spa-service", // 43  Hotel & Home Spa
  "jacuzzi-hydrotherapy", // 44  Steam, Sauna & Jacuzzi

  // ---- Location pages + location cards — 3:2 landscape ----
  "luxury-spa-suite-aerocity", // 45  Spa in Aerocity hero + area card; home double-room panel
  "body-massage-for-men", // 46  Spa in Gurgaon hero + area card
  "thai-massage-delhi", // 47  Spa in Dwarka hero + area card

  // ---- About page — 3:2 landscape ----
  "spa-lounge-friends", // 48
  "neck-massage-therapist", // 49  (also: Dwarka page)

  // ---- More location pages + location cards — 3:2 landscape ----
  "spa-stones-vasant-kunj", // 50  Spa in Vasant Kunj hero + area card
  "foot-massage-uttam-nagar", // 51  Spa in Uttam Nagar hero + area card
] as const;

export type ImageKey = (typeof SLOTS)[number];

/** Public URL of a site photo, e.g. imagePath("card-body-scrub") → "/images/image10.webp". */
export function imagePath(key: string): string {
  const i = (SLOTS as readonly string[]).indexOf(key);
  if (i === -1) throw new Error(`Unknown image "${key}" — add it to SLOTS in app/lib/images.ts`);
  return `/images/image${i + 1}.webp`;
}
