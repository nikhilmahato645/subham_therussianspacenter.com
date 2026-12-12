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
  russian: p("hero-russian-spa-aerocity.webp", "Woman relaxing during a Russian back massage at The Russian Spa Center, New Delhi", 600, 450),
  body: p("hero-body-massage-aerocity.webp", "Therapist giving a relaxing shoulder and body massage at a spa in Aerocity", 600, 450),
  relax: p("hero-relaxing-spa-delhi.webp", "Smiling guest enjoying a full body oil massage at a luxury spa in Delhi", 600, 450),
};

/* Dark banner carousel — 4:3, 900 × 675 */
export const BANNER = {
  hotel: p("banner-hotel-home-spa.webp", "Certified therapist giving a back massage in a warm, private room — hotel and home spa in Delhi NCR", 900, 675),
  russian: p("banner-russian-massage-therapist.webp", "Russian massage therapist working on a guest's neck and shoulders in Aerocity", 900, 675),
  night: p("banner-late-night-spa.webp", "Guest resting on a massage table with candles — late-night spa near Delhi Airport", 900, 675),
};

/* Treatment cards — 4:3, 800 × 600 */
export const CARD = {
  aromatherapy: p("card-aromatherapy-massage.webp", "Aromatherapy face and head massage with essential oils and rose petals", 800, 600),
  head: p("card-head-massage.webp", "Head and face massage for stress relief at a spa in Aerocity", 800, 600),
  hotStone: p("card-hot-stone-therapy.webp", "Heated basalt stones placed along the spine during hot stone therapy", 800, 600),
  scrub: p("card-body-scrub.webp", "Body polish cream applied to the back during a body scrub treatment", 800, 600),
  hotelRoom: p("card-hotel-room-spa.webp", "Therapist giving an in-room massage — hotel spa service in Aerocity", 800, 600),
  lateNight: p("card-late-night-massage.webp", "Candle-lit late-night massage by a professional therapist", 800, 600),
};

/* "Which massage is right for you?" chooser — 4:3, 800 × 600 */
export const CHOOSE = {
  stress: p("choose-stress-relief.webp", "Calming face and scalp massage for stress relief", 800, 600),
  back: p("choose-back-pain.webp", "Deep tissue back massage for back and shoulder pain", 800, 600),
  flight: p("choose-after-flight.webp", "Guest relaxing during a full body massage after a long flight", 800, 600),
  legs: p("choose-tired-legs.webp", "Foot and leg massage for tired legs", 800, 600),
  glow: p("choose-skin-glow.webp", "Guest in a spa robe during a skin-care treatment for glowing skin", 800, 600),
  muscles: p("choose-sore-muscles.webp", "Hot stone massage for sore muscles after the gym", 800, 600),
};

/* Staggered gallery strip — 3:4, 600 × 800. `mood` is the big overlay word, `book` what to book for it. */
export const GALLERY: (HomePhoto & { mood: string; book: string; href: string })[] = [
  { ...p("gallery-relaxing-massage.webp", "Guest smiling during a relaxing massage", 600, 800), mood: "Unwind", book: "Full body massage", href: "#body-massage" },
  { ...p("gallery-spa-facial-towel.webp", "Head massage with a soft towel wrap", 600, 800), mood: "Clear your head", book: "Head, neck & shoulder", href: "#body-massage" },
  { ...p("gallery-candle-massage.webp", "Therapist giving a candle-lit back massage", 600, 800), mood: "Recharge", book: "Russian massage", href: "#russian-spa" },
  { ...p("gallery-face-mask-relax.webp", "Guest relaxing in a towel at the spa", 600, 800), mood: "Pamper yourself", book: "A full spa visit", href: "#couple-spa" },
  { ...p("gallery-aromatherapy-oils.webp", "Lavender, candles and essential oils for aromatherapy", 600, 800), mood: "Breathe", book: "Aromatherapy massage", href: "#body-massage" },
  { ...p("gallery-face-massage.webp", "Relaxing face and neck massage by a spa therapist", 600, 800), mood: "Let go", book: "Swedish massage", href: "#body-massage" },
  { ...p("gallery-towel-wrap.webp", "Guest in a towel wrap after a spa treatment", 600, 800), mood: "Feel fresh", book: "Steam & wellness", href: "#russian-spa" },
  { ...p("gallery-head-massage.webp", "Scalp and temple massage with a towel wrap", 600, 800), mood: "Switch off", book: "Head massage", href: "#body-massage" },
  { ...p("gallery-face-mask-profile.webp", "Guest enjoying quiet me-time at the spa", 600, 800), mood: "Me-time", book: "Any hour, 24×7", href: "#hotel-home-spa" },
];
