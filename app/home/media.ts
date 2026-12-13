/**
 * Every photo on the home page, with its alt text and size. The files are the
 * numbered photos in /public/images — app/lib/images.ts says which number
 * each one is. Update `alt` here to describe what your photo actually shows:
 * alt text is read by Google Images and by screen readers.
 */

import { imagePath } from "../lib/images";

export type HomePhoto = { src: string; alt: string; w: number; h: number };

const p = (file: string, alt: string, w: number, h: number): HomePhoto => ({
  src: imagePath(file.replace(/\.webp$/, "")),
  alt,
  w,
  h,
});

/* Hero slider — 4:3, 1000 × 750 */
export const HERO = {
  russian: p("hero-russian-spa-aerocity.webp", "Therapist kneading a relaxed guest's shoulders during a Russian massage in Mahipalpur", 600, 450),
  body: p("hero-body-massage-aerocity.webp", "Thumb pressure along the neck and shoulder blade during a body massage", 600, 450),
  relax: p("hero-relaxing-spa-delhi.webp", "Guest resting on a massage table with soft candlelight behind her", 600, 450),
};

/* Dark banner carousel — 4:3, 900 × 675 */
export const BANNER = {
  hotel: p("banner-hotel-home-spa.webp", "Rolled white towels and massage oil bottles ready for a hotel or home spa visit", 900, 675),
  russian: p("banner-russian-massage-therapist.webp", "Therapist's hands working along a guest's back during a massage", 900, 675),
  night: p("banner-late-night-spa.webp", "Lit candles, orange towels, orchids and pebbles set out for an evening spa session", 900, 675),
};

/* Treatment cards — 4:3, 800 × 600 */
export const CARD = {
  aromatherapy: p("card-aromatherapy-massage.webp", "Small glass bottle of essential oil beside dried lavender", 800, 600),
  head: p("card-head-massage.webp", "Therapist's hands massaging a guest's temples and forehead", 800, 600),
  hotStone: p("card-hot-stone-therapy.webp", "Three heated basalt stones resting along a guest's spine", 800, 600),
  scrub: p("card-body-scrub.webp", "Open tub of sugar body scrub", 800, 600),
  hotelRoom: p("card-hotel-room-spa.webp", "Massage bed with a towel folded into a swan and candles in the background", 800, 600),
  lateNight: p("card-late-night-massage.webp", "Rows of lit tealight candles in the dark", 800, 600),
};

/* "Which massage is right for you?" chooser — 4:3, 800 × 600 */
export const CHOOSE = {
  stress: p("choose-stress-relief.webp", "Smooth black stones engraved with the words relax, body and soul", 800, 600),
  back: p("choose-back-pain.webp", "Therapist's hands pressing into a guest's upper back and shoulders", 800, 600),
  flight: p("choose-after-flight.webp", "Black spa stones, a white orchid and a bowl of scrub on a grey surface", 800, 600),
  legs: p("choose-tired-legs.webp", "Therapist massaging the sole of a guest's foot", 800, 600),
  glow: p("choose-skin-glow.webp", "Woman in a towel turban and bathrobe applying face cream", 800, 600),
  muscles: p("choose-sore-muscles.webp", "Therapist placing a heated stone on a guest's back", 800, 600),
};

/* Staggered gallery strip — 3:4, 600 × 800. `mood` is the big overlay word, `book` what to book for it. */
export const GALLERY: (HomePhoto & { mood: string; book: string; href: string })[] = [
  { ...p("gallery-relaxing-massage.webp", "Guest resting face-down on a massage table with her eyes closed", 600, 800), mood: "Unwind", book: "Full body massage", href: "#body-massage" },
  { ...p("gallery-spa-facial-towel.webp", "Smiling woman in a white bathrobe with her hair wrapped in a towel", 600, 800), mood: "Clear your head", book: "Head, neck & shoulder", href: "#body-massage" },
  { ...p("gallery-candle-massage.webp", "Lit wooden candle holders, an orchid and pebbles beside an orange towel", 600, 800), mood: "Recharge", book: "Russian massage", href: "#russian-spa" },
  { ...p("gallery-face-mask-relax.webp", "Woman in a bathrobe and towel turban with face cream on her cheek", 600, 800), mood: "Pamper yourself", book: "A full spa visit", href: "#couple-spa" },
  { ...p("gallery-aromatherapy-oils.webp", "Essential oil bottles behind white carnations", 600, 800), mood: "Breathe", book: "Aromatherapy massage", href: "#body-massage" },
  { ...p("gallery-face-massage.webp", "Open hand holding an orchid flower above black spa stones", 600, 800), mood: "Let go", book: "Swedish massage", href: "#body-massage" },
  { ...p("gallery-towel-wrap.webp", "Rolled white towels with a red hibiscus flower and stacked stones", 600, 800), mood: "Feel fresh", book: "Steam & wellness", href: "#russian-spa" },
  { ...p("gallery-head-massage.webp", "Therapist's hands massaging a guest's temples during a head massage", 600, 800), mood: "Switch off", book: "Head massage", href: "#body-massage" },
  { ...p("gallery-face-mask-profile.webp", "Serum dropper held close to a woman's cheek", 600, 800), mood: "Me-time", book: "Any hour, 24×7", href: "#hotel-home-spa" },
];
