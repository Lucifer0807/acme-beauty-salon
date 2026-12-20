# Acme Beauty Salon

Website for [Acme Beauty Salon](https://acmebeautysalon.com), a women's beauty salon in Nagda, Madhya Pradesh, run by Varsha Khandelwal.

## Pages
- `index.html`: home (hero, lookbook wall, rate card, bridal, owner, work reel, reviews, WhatsApp booking builder, visit)
- `gallery.html`: full gallery with filters (`#bridal`, `#hair-styling`, `#coloring`, `#skincare`, `#nails`) and a lightbox
- `portfolio.html` (served at `/portfolio` via a rewrite in `vercel.json`): full-screen, swipe-up portfolio of all gallery photos, made to share as a link on WhatsApp. Generated from the gallery's photo list; own `portfolio.css` and `portfolio.js`. Link preview image: `assets/img/og-portfolio.jpg`.
- `404.html`: not-found page (Vercel serves it automatically, set to noindex)

## SEO and AEO
- `robots.txt` and `sitemap.xml` at the root. Update `lastmod` in the sitemap when a page changes, and add any new page to it.
- `llms.txt`: plain summary of the business for AI assistants. Keep prices, hours and address in sync with `index.html`.
- Structured data (JSON-LD) sits at the bottom of each page: BeautySalon, Person, WebSite and FAQPage on the home page; ImageGallery and BreadcrumbList on the gallery. If you edit an FAQ answer, edit it in both the visible FAQ and the JSON-LD.

## How it's built
Plain HTML, one `style.css`, one `script.js`. No build step, no frameworks, no GSAP.
Fonts: Gloock, Hanken Grotesk, Tiro Devanagari Hindi and Kalam from Google Fonts.
The marigold toran at the top is `assets/toran.svg`.

## Photos
Web-sized copies live in `assets/img/` as `NN-640.webp` and `NN-1400.webp`.
To add a photo, export it at 640px and 1400px wide as WebP (quality ~75) and reference it with `srcset`,
like the existing ones. Keep originals out of the repo; phone photos are 3 to 5 MB each.

Photos 42 to 54 are the salon's signature shots. They run the hero, the drifting lookbook wall under it
(`.lookbook` in `index.html`, five columns, the last two only on wide screens), the start of the work reel,
the bridal collage, and carry a star and the "Our best" filter (`data-cat="... best"`) in the gallery.

## Hosting
Vercel, static. `vercel.json` sets long caching for `/assets` and redirects the old `/owner.html` mockup to the home page.

---
Built by [Raghav Khandelwal](https://github.com/Lucifer0807)
