# spainaerocity.net

Next.js (App Router) rebuild of spainaerocity.net. It is a fully static export: no Node server is needed in production.

## Commands

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the static site to out/
npm start        # previews out/ locally
```

## Deploy

1. Run `npm run build`.
2. Upload everything inside `out/` to the web root, **including the hidden `.htaccess`**.
3. In Google Search Console:
   - Remove the old `sitemap_index.xml`.
   - Submit `https://spainaerocity.net/sitemap.xml`.
   - Request indexing for the home page and the five location pages.

`.htaccess` (from `public/`) does four jobs:
- serves `404.html` for missing pages;
- 301-redirects every old WordPress URL to its closest new page, so earned rankings carry over;
- adds caching, compression and security headers;
- includes HTTPS/bare-domain forcing, commented out — enable it once SSL is confirmed.

The redirects need an Apache or LiteSpeed host. On Vercel, Netlify or Cloudflare Pages, port them to that platform's redirect file.

## Where to edit things

| What | File |
| --- | --- |
| Phone, address, hours, map, social links, stats | `app/lib/site.ts` |
| Treatments, prices, first-visit offer, Google reviews | `app/lib/services.ts` |
| Location page content (one file per area) | `app/spa-in-*/data.ts` |
| Home page copy and FAQs | `app/home/data.ts` |
| Colours, fonts, radii | `app/theme.css` |
| Sitemap / robots | `app/sitemap.ts`, `app/robots.ts` |
| AI-assistant summary (GEO) | `public/llms.txt` |

Business details live in one place (`site.ts`). The page text, footer, JSON-LD schema and contact form all read from it, so the business name, address and phone (NAP) always match.

Images are responsive WebP pairs in `public/images/` (`name-640.webp` and `name-1200.webp`), used through `<Img name="…" />`.

## Home page photos (`public/home_images/`)

The home page's hero photos, banner, treatment cards, chooser and photo strip use single WebP files in `public/home_images/`, listed with their alt text in `app/home/media.ts`. They are currently free-licence placeholder photos from Pexels — replace them with the spa's own photos.

### How to replace a photo
```text
1. Crop your photo to the same shape as the one it replaces (sizes below).
2. Save it as .webp (70-80% quality) with EXACTLY the same file name and
   overwrite the old file.  Or use any name and update the path in
   app/home/media.ts.
3. In app/home/media.ts, update the photo's "alt" text so it describes what
   your photo shows (Google Images and screen readers read it).
4. Run  npm run build  and upload the new out/ folder.

Use only photos you own or have permission to use, and keep them
professional (therapists in uniform, guests in towels or robes, the rooms).

SLOT                                   SIZE (w x h)   WHERE IT SHOWS
hero-russian-spa-aerocity.webp          600 x 450     Hero photo 1 (loads first)
hero-body-massage-aerocity.webp         600 x 450     Hero photo 2
hero-relaxing-spa-delhi.webp            600 x 450     Hero photo 3
banner-hotel-home-spa.webp              900 x 675     Dark banner, slide 1
banner-russian-massage-therapist.webp   900 x 675     Dark banner, slide 2
banner-late-night-spa.webp              900 x 675     Dark banner, slide 3
card-aromatherapy-massage.webp          800 x 600     Body Massage tab - Aromatherapy card
card-head-massage.webp                  800 x 600     Body Massage tab - Head, Neck & Shoulder card
card-body-scrub.webp                    800 x 600     Russian Spa tab - Body Scrub card
card-hot-stone-therapy.webp             800 x 600     Couple & Luxury tab - Hot Stone card
card-hotel-room-spa.webp                800 x 600     Hotel & Home Spa tab - Hotel room card
card-late-night-massage.webp            800 x 600     Hotel & Home Spa tab - Late-night card
choose-stress-relief.webp               800 x 600     "Which massage is right for you?" - stressed
choose-back-pain.webp                   800 x 600     ... - stiff back and shoulders
choose-after-flight.webp                800 x 600     ... - after a long flight
choose-tired-legs.webp                  800 x 600     ... - tired legs and feet
choose-skin-glow.webp                   800 x 600     ... - glowing skin
choose-sore-muscles.webp                800 x 600     ... - sore muscles
gallery-*.webp  (9 files)               600 x 800     "Relax the way you like!" photo strip

Other cards use the spa's own photos from public/images (the -640/-1200 pairs).
```

## Adding a new area page

1. Copy one of the `app/spa-in-*` folders and rewrite its `data.ts` with genuinely new content. Near-duplicate area pages hurt rankings.
2. Add the new area to `AREA_INDEX` in `app/lib/location.ts`. The navbar, footer, sitemap and "other areas" links update automatically.
