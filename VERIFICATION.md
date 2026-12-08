# Tudy verification report

The site was built locally. No deployment was performed, and no files in the existing SaaS repositories were changed.

## Passed

| Check | Result |
| --- | --- |
| Next.js production build | Next.js 16.5.1 compiled, completed TypeScript validation and generated 34 static pages and assets. Contact, demo and lead routes render on demand. |
| TypeScript and ESLint | TypeScript strict checking and ESLint passed. Third-party declaration checks are skipped. |
| Unit tests | All 3 passed. Covered package count and ordering, annual totals, selected-plan validation and lead validation. |
| Chrome Playwright | All 7 passed, including the interactive class-day walkthrough and portal switching. Covered desktop and keyboard mobile navigation, annual pricing and prefill, keyboard FAQ, portal destinations, unknown URLs returning 404, sitemap URLs returning 200, metadata and social image, responsive layouts, accessibility and lead form paths. |
| Responsive layouts | Homepage and pricing passed horizontal-overflow checks at all nine requested sizes, from 320×568 through 1920×1080. |
| Accessibility | No axe violations on the homepage, pricing, demo, and portal selection pages under tested WCAG A/AA rule tags. |
| Lead form | A local synthetic receiver returned a failure and an accepted response. The browser displayed the corresponding error and confirmation. The unconfigured production endpoint returned 503. |
| SEO and crawler checks | Confirmed absolute canonical metadata, Open Graph image, JSON-LD parsing, sitemap contents, crawler rules and correct 404s. Default non-indexable build returned a disallow-all robots policy and an empty sitemap. |
| Dependency audit | Yarn audited 487 packages and reported zero vulnerabilities. |

The exact annual totals are LKR 28,704 for Starter, LKR 57,504 for Growth and LKR 95,904 for Professional. Enterprise is quote-based.

## Lighthouse

Baseline mobile lab run before the interactive homepage refresh, using Lighthouse 13.7.0 and Chrome.

| Measure | Result |
| --- | --- |
| Performance | 98 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 69 with indexing deliberately disabled. The failed automatic SEO audit was the indexing block. |
| Largest Contentful Paint | 0.9 s |
| Cumulative Layout Shift | 0 |
| Total Blocking Time | 160 ms |
| Initial transferred resources | 268 kB total, including 160 kB of JavaScript and 66 kB of fonts. No third-party requests. |

Lighthouse is a local lab measurement. Field LCP, INP and CLS at the 75th percentile require real traffic. Manual screen-reader and zoom testing, the production Search Console checks, Schema.org Validator, and Google Rich Results Test remain open. No live analytics account was connected.

## Product evidence and launch dependencies

- Feature and portal copy was based on the existing frontend route definitions in Tution-saas-FE/src/App.tsx and its dashboard, student and teacher pages, with supporting API controllers in Tution-saas-BE. The PDF receipt implementation and QR card and scan screens are present in source. The authenticated QR workflow and live fee recording still require a test run on an approved demo instance before publishing them as successful demonstrations.
- The logo is a provisional graduation-cap mark. The hero workspace and workflow examples are illustrative. Supply the approved logo and sanitized product screenshots when available.
- Approve the prices, inclusions, limits and over-capacity rules. Confirm taxes, setup fees, onboarding, storage and support terms. Approve any Enterprise custom options before making sales commitments.
- Supply the canonical marketing domain, live application origin and public contact options. Verify administrator, teacher and student access against the real application. Supply verified social accounts and any approved testimonials if they should appear.
- Configure the approved lead receiver and shared rate-limit store. Verify durable delivery, handling of retries, access controls, retention and deletion with synthetic records before accepting real leads.
- Approve privacy, terms, cookies and refunds before publishing the legal URLs. Review draft resource content and record real author and publication information before publishing. See drafts/legal.md and drafts/editorial-plan.md.
- Confirm analytics consent, verification identifiers and crawler preferences before deployment. Run the post-deployment checks in README.md once the approved domain is available.

