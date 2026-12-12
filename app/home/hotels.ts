/**
 * "Our hotel outlets" on the home page. Content carried over from the brand's
 * previous site. Photos live in /public/hotels/ — to change one, overwrite the
 * file with the same name (landscape, about 900 px wide, WebP).
 */
export type Hotel = { name: string; area: string; text: string; image: string; alt: string };

export const HOTELS: Hotel[] = [
  {
    name: "Pullman New Delhi Aerocity",
    area: "Aerocity",
    text: "Relax with premium Russian spa treatments at Pullman, offering full-service luxury that is ideal for recovery after long international flights.",
    image: "/hotels/pullman-new-delhi-aerocity.webp",
    alt: "Pullman New Delhi Aerocity hotel building",
  },
  {
    name: "JW Marriott New Delhi Aerocity",
    area: "Aerocity",
    text: "Unwind at JW Marriott with a luxurious night-time Russian massage and top-tier treatments available 24/7 for complete relaxation and comfort.",
    image: "/hotels/jw-marriott-new-delhi-aerocity.webp",
    alt: "JW Marriott New Delhi Aerocity hotel building",
  },
  {
    name: "The Suryaa New Delhi",
    area: "New Friends Colony",
    text: "Exceptional Russian massage and spa experiences that make your stay deeply relaxing and truly unforgettable, every time.",
    image: "/hotels/the-suryaa-new-delhi.webp",
    alt: "The Suryaa New Delhi hotel in New Friends Colony",
  },
  {
    name: "Roseate House Aerocity",
    area: "Aerocity",
    text: "Top-quality Russian massage and spa services that make every visit soothing, refreshing and memorable.",
    image: "/hotels/roseate-house-aerocity.webp",
    alt: "Roseate House Aerocity hotel exterior",
  },
  {
    name: "Le Méridien New Delhi",
    area: "Connaught Place",
    text: "A luxurious Russian spa experience that combines relaxation, elegance and expert therapy with five-star hospitality.",
    image: "/hotels/le-meridien-new-delhi.webp",
    alt: "Le Méridien New Delhi hotel near Connaught Place",
  },
  {
    name: "Aloft New Delhi Aerocity",
    area: "Aerocity",
    text: "A luxurious Russian spa experience that blends deep relaxation with modern elegance, in the heart of Aerocity.",
    image: "/hotels/aloft-new-delhi-aerocity.webp",
    alt: "Aloft New Delhi Aerocity hotel at night",
  },
];
