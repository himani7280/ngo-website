# Hope Foundation – NGO Website

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · GSAP (ScrollTrigger + SplitText)

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Structure (same pattern as vortex-fitness)
```
data/
  siteData.json   <- ALL website content (text, images, SEO, nav, forms)
  siteData.ts     <- the single typed data layer (types + exports + helpers)
app/              <- 28 pages (+ not-found, sitemap, robots, manifest)
components/
  Navbar, Topbar, Footer, ScrollEffects (GSAP), BackToTop
  sections/       <- page sections (Hero, Stats, ProgramsGrid, ...)
  ui/             <- Button, SectionHeading, PageHeader, LeadForm, ...
public/images/    <- logo + all photos (webp)
```
To change any text, image path, phone number, program, event, blog post etc., edit `data/siteData.json` only.

## Pages (28)
/ · /about · /our-story · /mission-vision · /team · /team/[id] · /programs · /programs/[slug] · /projects · /impact ·
/success-stories · /reports · /volunteer · /sponsor-a-child · /donate · /partners · /careers · /events · /events/[slug] ·
/gallery · /blog · /blog/[slug] · /media · /faq · /contact · /thank-you · /privacy-policy · /terms

## SEO
Per-page metadata, canonical URLs, OpenGraph/Twitter, JSON-LD (NGO, BreadcrumbList, Article, Event, FAQPage, Service, Person),
sitemap.xml, robots.txt, web manifest, semantic HTML, alt text on every image.
Set the real domain in `data/siteData.json` -> `NGO.site.url`.

## Animations
`components/ScrollEffects.tsx` reads data attributes: `data-reveal` (up/left/right/zoom), `data-stagger`, `data-parallax`,
`data-count`, `data-bar`, `data-split`, `data-draw`. Disabled automatically for `prefers-reduced-motion`.

## Before launch
- Replace sample phone, email, address, bank details, registration numbers and report PDFs.
- Forms (`LeadForm`, `DonateWidget`) currently redirect to /thank-you; connect your backend / Razorpay there.
- Team and testimonial people use monogram avatars. Add real photos by setting `image` in the JSON.
- Photos come from Wikimedia Commons (open licences). Credits: `public/images/credits.json`. Replace with your own photography when available.
