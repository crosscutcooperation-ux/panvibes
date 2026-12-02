# PanVibes product conversion and worldwide coverage update

Owner-approved scope, 2 December 2026.

## Buyer experience

- Makhana and dry ginger now have the requested bulk-export headlines. Turmeric powder and moringa use the same landing-page pattern.
- The main and floating buttons say **Get Free Sample + Quote**. The floating button remains available while scrolling.
- Product-page popups show only Name, Email, Your country, Product and Quantity. Product and request purpose are prefilled. The contact page and other general forms retain their fuller fields.
- Successful product submissions show **Thanks — our team will send your quote within 24 hours.** The saved enquiry reference remains visible.
- Existing reCAPTCHA, honeypot, validation, rate limiting and reference-based lead deduplication remain in place.
- Product WhatsApp links prefill **Hi, I'd like a quote for [product]** and use the existing business number.
- Moringa keeps its 25 kg MOQ; the other ad landing products show 50 kg.
- The existing turmeric-powder page is retained; `/products/turmeric` redirects there and preserves query parameters, including gclid.

## Certifications and assets

FSSAI, APEDA, Spices Board, ISO 22000, HACCP and ISO 9001 logos were extracted from page 7 of the supplied website brochure, then compressed to WebP. The seven badge images total about 26 KB. NABL is labelled **NABL lab testing**, reflecting laboratory accreditation. Supplier names and raw COA PDFs were not added.

## Worldwide wording

Updated homepage sourcing text and statistics, footer, contact page, product and export pages, services, buyer guides, FAQs, organization coverage schema and chatbot instructions. Primary focus remains India, UK, USA, Europe and UAE. European delivery guidance still requests country and city. The brochure and company-profile downloads also have their five-market restrictions replaced.

## Verification and SEO follow-up

- Production build and TypeScript checks passed. Lint has existing About-page image warnings.
- Browser checks cover phone (390 px) and desktop (1440 px), the four ad landing pages, five-field product popups, unchanged full contact form, WhatsApp prefills, consented GA script and gclid retention.
- An intercepted submission check confirms no lead event on browser validation, server rejection, missing reference or pending request; successful confirmed references emit `generate_lead` once, including `enquiry_ref`. Retrying the same reference does not count twice.
- Browser checks create no actual enquiry, notification email or external analytics event.
- The four ad landing heroes use precompressed, versioned WebP assets (640 px mobile / 1280 px desktop) served directly by Nginx, avoiding runtime resizing. Hero images load eagerly with high fetch priority; lower product images retain native lazy loading. Compact mobile hero content and small certification assets reduce unnecessary initial image transfer.
- These checks do not prove receipt in GA4 or Google Ads. The SEO team should use Tag Assistant / GA4 DebugView for one legitimate, consented submission, verify key-event/import settings and avoid configuring a second duplicate GA4 event through GTM.
- Analytics remains consent-controlled. Click/session differences alone do not establish slow loading. A universal under-three-second mobile load time is not guaranteed by this release.

Verification commands:

```sh
npm run lint
npm run build
PLAYWRIGHT_MODULE=/path/to/playwright BROWSER_PATH=/path/to/chromium SITE_URL=http://localhost:3100 node scripts/check-lead-tracking.mjs
PLAYWRIGHT_MODULE=/path/to/playwright BROWSER_PATH=/path/to/chromium SITE_URL=http://localhost:3100 node scripts/check-product-landings.mjs
```
