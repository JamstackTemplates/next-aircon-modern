# Local verification

- `npm ci` and `npm run check` passed. The check includes 34 tests, TypeScript and a static Next.js export.
- Chromium captures covered all seven pages at 1440px and 390px in light and dark. The review included the Home first screen, focus states, the district map, mobile Contact, and the error page. All routes fit at 360px.
- Browser checks exercised keyboard navigation, system and symptom filters, fragment links, suburb search, checklist copying, live hours refresh, the theme control and print rules. Without JavaScript the catalogues, native symptom disclosures, suburb lists, checklists and neutral hours remain readable.
- Isolated `/climate-preview` exports passed with and without a public test form ID. The checks covered the single Contact host and bootstrap, the email fallback, full-document fragment navigation, canonical URLs, sitemap, site icon and social image. The configured test simulated a CDN request failure to exercise the fallback.
- In the isolated copy, changing the medium zoned system to $11,900 and limited availability updated both price displays and its Systems badge. Adding Taylor to Gungahlin made it searchable. The example edits stayed in the isolated copy.
- The isolated check ran without the `jamstacks/` directory. The separate gallery test passed against fresh desktop captures in [light](jamstacks/home-light.jpg) and [dark](jamstacks/home-dark.jpg). The [social image](public/og.png) is 1200×630.

Deployment and live enquiry delivery were outside these checks.
