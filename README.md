# The Korean Table — A Practical Guide to Korean Food, Dining & Home Cooking

An independent English-language editorial magazine about Korean food: ordering at a Korean BBQ and traditional restaurant, and the four jars of a Korean pantry. Static HTML, CSS and vanilla JS — no build step, no framework, no backend. Ready for GitHub Pages, Cloudflare Pages or any static host.

**Status: local preview only (pre-launch).** The site is deliberately **not indexed**: every HTML page carries `<meta name="robots" content="noindex, nofollow">` and `robots.txt` is `Disallow: /`. Nothing has been pushed to GitHub and no domain is attached. The site is a content reserve for an English property, to get its own `.com` domain only after the first site (`seoullocaledit.com`) proves out AdSense approval and revenue.

---

## Structure

```
korean-table-edit/
├── index.html                     Homepage — editorial hero, filter tabs, article cards, Editor's pick, four moves at a Korean table, Topic Explorer
├── about.html                     About + editorial policy + food/allergy disclaimer
├── contact.html                   Contact form (composes an email via mailto) + work-with-us
├── privacy.html                   Privacy policy incl. Google AdSense / cookies disclosure (#cookies)
├── terms.html                     Terms of use (informational only, not medical or dietary advice)
├── 404.html                       Not-found page
├── articles/
│   ├── ordering-korean-bbq-traditional-restaurant.html          (Dining, ~3,900 words of narrative prose)
│   └── korean-pantry-guide-gochujang-doenjang-ganjang-sesame-oil.html  (Pantry, ~3,900 words of narrative prose)
├── assets/
│   ├── style.css                  Design system (oatmeal / ink / gochujang brick / deep olive / sesame gold; Fraunces + DM Sans)
│   ├── main.js                    SITE_ARTICLES data → search, topic counts, latest list, auto related articles; filters, menu, TOC, share, contact form, Seoul clock
│   └── favicon.svg
├── images/                        24 real photographs (WebP; Photo Korea KOGL Type 1 + one Wikimedia CC BY-SA 3.0) + SOURCES.md
├── robots.txt                     Disallow: / (pre-launch)
├── ads.txt                        Placeholder — see "Before you publish"
├── sitemap.xml                    Dormant until launch
└── README.md
```

## Run locally

```bash
cd sites/korean-table-edit
python3 -m http.server 8000
# open http://localhost:8000
```

No build step. Editing HTML/CSS/JS is enough.

---

## Pre-launch noindex setup (KEEP UNTIL DOMAIN IS ATTACHED)

The site must stay invisible to search engines while it is only a local/staging build:

1. **Every HTML page** (`index.html`, `about.html`, `contact.html`, `privacy.html`, `terms.html`, `404.html`, both files in `articles/`) has this tag right after the viewport meta:
   ```html
   <meta name="robots" content="noindex, nofollow">
   ```
2. **robots.txt** contains `User-agent: *` / `Disallow: /`.
3. **ads.txt** is a commented placeholder (no live ad serving).
4. **sitemap.xml** exists but is dormant; do not submit it to Search Console yet.
5. **Canonical / Open Graph / JSON-LD URLs** all point at the placeholder host `https://thekoreantable.com` (marked with `SITE_URL` comments in each file's head). They are harmless while noindexed and make the launch switch a one-line find-and-replace.

### Launch checklist — when the `.com` domain is connected

- [ ] Buy/attach the domain and configure HTTPS (GitHub Pages / Cloudflare Pages custom domain).
- [ ] **Remove `noindex`**: delete the line `<meta name="robots" content="noindex, nofollow">` from every HTML file (8 files: root × 6 + articles × 2 … plus any new article). Quick check: `grep -rl 'noindex' --include='*.html' .` must return nothing.
- [ ] **Open robots.txt**: replace the `User-agent: * / Disallow: /` block with `User-agent: *` / `Allow: /` (keep the comment).
- [ ] **Set SITE_URL**: replace every `https://thekoreantable.com` with the live domain in `canonical`, `og:url`, `og:image`, `twitter:image`, `<meta property="article:...">` and all JSON-LD blocks (`index.html`, both articles, `about.html`, `contact.html`, `privacy.html`, `terms.html`, `sitemap.xml`). `grep -rl 'thekoreantable.com' .` lists every file.
- [ ] **AdSense**: paste the AdSense loader into `<head>` of each page; add `<meta name="google-adsense-account" content="ca-pub-…">`. Replace each `.ad-slot` placeholder span (home band + article rail) with the real `<ins class="adsbygoogle">` unit — or delete the placeholder if you prefer no ads at launch. Add the publisher line from AdSense to `ads.txt` in the form `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`.
- [ ] **Consent banner** (EEA/UK readers): add a CMP (e.g. Google-certified consent tool) before enabling personalised ads — `privacy.html#cookies` already promises this.
- [ ] **Search Console**: verify the domain, submit `sitemap.xml`, request indexing for the homepage and both guides.
- [ ] **Analytics (optional)**: add GA4 `gtag.js` to `<head>` if wanted; update the "Analytics" section of `privacy.html`.
- [ ] **Contact email**: `hello@thekoreantable.com` currently appears in `contact.html`, `about.html`, `privacy.html`, `terms.html`, `main.js` (mailto compose) and JSON-LD. Create the mailbox or change the address everywhere (`grep -rn 'hello@thekoreantable.com' .`).
- [ ] **OG image**: OG tags currently use the hero/cover WebP; for best link previews add a 1200×630 JPG and point `og:image` at it.
- [ ] **Test after launch**: Settings → "Test live URL" or fetch as Google; confirm `noindex` is gone from the served HTML.

---

## Publishing a new guide (how the automatic linking works)

1. Add `articles/<slug>.html` (copy the head/header/footer from an existing article; keep `data-root="../"`, the noindex tag and the `SITE_URL` placeholder comment).
2. Add one entry to **`SITE_ARTICLES`** at the top of `assets/main.js`:
   ```js
   {
     slug: 'new-guide.html',
     category: 'homecooking',        // dining | pantry | homecooking | culture
     categoryLabel: 'Home Cooking',
     kicker: 'Short kicker',
     title: 'Full article title',
     shortTitle: 'Short title for lists',
     excerpt: 'One or two sentences for search and cards.',
     image: 'images/your-image.webp',
     imageAlt: 'Describe the photo',
     date: '2026-12-30T09:00:00+09:00',
     displayDate: '30 December 2026',
     readTime: '10 min read'
   }
   ```
3. Add a card to the homepage `#notesGrid` in `index.html` (with `data-category="homecooking"` etc.) and, if you want it in the hero/feature blocks, update those manually.

What updates **automatically** without touching older articles:
- The **"Keep reading" related grid** at the foot of every article (`data-related-auto`) — same-category first, then newest, excluding the current page, up to 3.
- **Search** results and topic counts (`data-topic-count`) and the Latest guides lists (`data-latest-list`) and guide count words (`data-guide-count`).
- The homepage filter tabs work off `data-category` on `#notesGrid` cards; header/mobile menu links use `index.html?cat=<category>#notes`. Available categories: `dining`, `pantry`, `homecooking`, `culture`. An empty category shows a friendly "on the way" message.

There is **no newsletter form** (front-end-only subscribe forms that trick readers are deliberately omitted) and **no comment section** (spam / ad-click dilution risk).

---

## Design notes

- **Palette:** oatmeal `#F4ECDD`, paper `#FFFDF8`, deep oatmeal `#ECE1CD`, ink `#221A12`, gochujang brick `#B13C28`, deep olive `#566131`, sesame gold `#C19245` — a warm, light food-magazine tone that is deliberately distinct from the travel site (dark), the K-beauty magazine (porcelain/sage) and the coast edition (slate blue).
- **Type:** Fraunces (display serif with soft, slightly wonky curves + italics) with DM Sans (UI/body), Google Fonts with `display=swap` and system fallbacks.
- **Layout:** two-column editorial hero with an "In this issue" card, premise strip, filterable 2-up article grid, Editor's pick feature, four-move table band, ad band (reserved), Topic Explorer; sticky article rail with TOC highlight, reserved ad slot and reading cards; mobile 390 px layout with slide-in menu and in-page TOC.
- **Performance:** WebP images 29–344 KB, lazy loading below the fold, no JS libraries, inline SVG icons, CSS-only animations.
- **Accessibility:** skip link, focus-visible outlines, aria labels, `prefers-reduced-motion`, semantic landmarks, alt text on every image.
- **SEO / AdSense readiness:** unique titles/descriptions, canonical, Open Graph/Twitter cards, Article + BreadcrumbList + FAQPage + WebSite/Organization JSON-LD, clean ad-slot whitespace, privacy/cookies, terms, about, contact, 404, ads.txt, sitemap, robots.
- **Content guardrails:** both guides say they are general food and cooking information, not medical or dietary advice; allergy notes are explicit; no sponsored claims; footers state the site is independent and not affiliated with any restaurant, food brand or retailer.

## Photos

All 24 images are real photographs. 23 are **KOGL Type 1** photos from **Korea Tourism Organization Photo Korea** (한국관광공사 포토코리아) — commercial use permitted with attribution — and one (the sesame oil bottle) is a **CC BY-SA 3.0** photograph by Rainer Zenz from Wikimedia Commons. Downloaded at full resolution and converted to WebP (long edge 1600 px; three gochujang portraits cropped to 3:2 at 720 × 480; the oil bottle 1200 px wide). No close-up faces, no photos from other blogs, no commercial stock watermarks. Photographer credits are in the captions and in [`images/SOURCES.md`](images/SOURCES.md).

## Tested

Local render (Playwright/Chromium) at 1280×900 and 390×844: all internal links, category tabs and `?cat=` deep links, search, related-articles auto-fill, latest list, topic counts, mobile menu, contact form validation, no console errors, no horizontal overflow, all images `naturalWidth > 0`, `noindex` present on every page. Preview captures: `downloads/site4-home-preview.png` and `downloads/site4-article-preview.png`.

> Note: in this environment Playwright needs `LD_LIBRARY_PATH=/workspace/.libs/root/usr/lib/x86_64-linux-gnu` before running.
