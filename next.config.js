/**
 * Static export: `next build` writes plain HTML/CSS/JS to `out/`, which runs on
 * any host (cPanel/Hostinger/LiteSpeed, Netlify, Cloudflare Pages, S3).
 *
 * `trailingSlash: true` keeps the exact URL shape the old WordPress site used
 * (`/spa-in-aerocity/`), so ranked URLs do not change. Every canonical,
 * sitemap entry and internal link in this project ends in "/".
 *
 * Redirects for retired WordPress URLs cannot live here (unsupported with
 * `output: "export"`); they are in `public/.htaccess`.
 */
/** @type {import('next').NextConfig} */
module.exports = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
};
