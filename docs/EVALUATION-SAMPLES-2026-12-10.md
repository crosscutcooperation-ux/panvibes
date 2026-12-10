# Evaluation sample enquiry update — 10 December 2026

- Hero and floating product CTA: **Request Sample + Quote**.
- Product enquiry intro begins **Request an evaluation sample and a bulk quote. Our team will respond within 24 hours.** The remainder stays the same.
- Product popups now require Company name and Business type, alongside Name, Email, Country, Product and Quantity.
- Business type options: Importer / Distributor / Manufacturer / Retailer / Other.
- Below Submit: **Evaluation samples are available to registered importers, distributors and manufacturers. Sample product is complimentary; courier charges are borne by the buyer and are adjusted against the first confirmed order.**
- Required business fields are validated on the server for product-page enquiries. Other forms retain their existing requirements.
- Business type is stored in SQLite and included in notification emails, admin enquiry details and CSV exports. Existing records get an empty business-type value through an additive migration.
- Spam protection and successful-reference-only lead tracking remain in place. Intercepted browser checks do not create actual enquiries or send notification emails.

Validation: production build and TypeScript, lint (existing warnings), dependency audit (zero vulnerabilities), isolated database migration/persistence/deduplication checks, mobile/desktop product-popup checks and lead-event regression checks.
