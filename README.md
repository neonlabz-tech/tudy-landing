# Tudy marketing website

This is the standalone Next.js App Router website for Tudy by NeonLabz. The tuition SaaS and its authentication remain in their existing repositories.

## Local development

Use Node.js 22 or newer and Yarn Classic.

```sh
yarn install --frozen-lockfile
yarn dev
```

Copy .env.example to .env.local when you want to configure external destinations. A clean local run renders the full marketing site with a sample mark, illustrative dashboard, proposed prices, and disabled lead delivery and portal destinations. Replace the sample mark in src/app/icon.svg when the approved logo is available. The header and favicon use that same asset.

## Content and configuration

- src/config/site.ts defines the public identity, contact details, portal paths and crawler preferences. Configure APP_URL with the existing application origin. The login paths were confirmed in the SaaS frontend source.
- src/config/pricing.ts is the source for all packages, limits, inclusions and annual calculations. Set PRICING_APPROVED=true only after approval of rates, inclusions and terms. While approvals are pending, the site labels the proposal and omits structured offer prices. There is no checkout.
- src/content/content.ts contains feature, solution and FAQ copy. The public copy is in English for Sri Lanka. Add locale dictionaries and localized routes together when Sinhala or Tamil content is approved, including per-locale canonicals, hreflang and sitemap entries.
- src/content/resources.ts contains article and guide records. Review content before setting draft=false and supply an author and real publication date. Empty resource indexes have noindex metadata. Legal policy outlines are in drafts/legal.md and have no public routes until approved.
- The hero preview uses sample content. Replace it with sanitized approved screenshots when available, including mobile-sized assets and useful alt text. Customer quotes and social links can be added after verification and permission.

## Lead delivery

Configure an approved HTTPS endpoint in LEAD_WEBHOOK_URL. The API posts the request JSON with a bearer token configured in LEAD_WEBHOOK_TOKEN. The receiver should return a 2xx response only after durable acceptance and use the Idempotency-Key header to avoid duplicate deliveries. Configure the endpoint to deduplicate delivery failures and retries. Keep both the Redis token and receiver token server-side.

Set RATE_LIMIT_STORE_URL and RATE_LIMIT_STORE_TOKEN to a shared Upstash-compatible Redis REST store with POST command and EVAL support. The API uses shared rate counters for network and email, a honeypot and a time-limited deduplication key. On non-Vercel hosting, configure a trusted reverse proxy to overwrite client IP headers and block direct access to the origin. Confirm where leads are stored, who can access them, retention and deletion procedures with the owner. The end-to-end fixture uses local synthetic records and never calls a production provider.

## Deployment preparation

1. Set the Vercel project root to this directory and use the Node.js runtime with yarn build. A compatible Node host can use yarn start after building. Build separately for preview and production because canonical and policy metadata are generated at build time.
2. Add the approved custom domain to the hosting project. Use the DNS records supplied by the host and wait for HTTPS issuance. Configure redirects from alternate marketing hostnames to the chosen HTTPS origin. Keep the SaaS origin on its separate application subdomain.
3. Set SITE_URL to the approved canonical HTTPS origin and APP_URL to the live SaaS origin. Confirm all three login destinations in production. Fill in real contact options and verify that email, telephone, WhatsApp and the demo scheduler lead to the correct team.
4. Configure approved lead delivery and test end to end with synthetic records. Review the final legal pages, consent copy, branding, pricing and screenshots before launch. Keep ENABLE_INDEXING=false on preview and staging. After approval enable it only in production. Crawler settings are independent of access control, so use host authentication for genuinely private previews.
5. Set SEARCH_CONSOLE_VERIFICATION and BING_VERIFICATION if using HTML meta verification. After the production build is live, submit /sitemap.xml in both consoles and inspect /robots.txt and the homepage canonical. OAI-SearchBot can reach public content when indexing is enabled. ALLOW_AI_TRAINING controls the separately listed training crawlers.
6. If GA4 is approved, set GA_ID. Analytics loads only after the visitor opts in. Configure GA4 enhanced measurement to disable automatic form interactions and history-based page views so the explicit events are used. Verify consent, event deduplication and absence of lead data in the payload using the provider's debug tools. An alternative provider can be connected at src/lib/analytics.ts after consent review.
7. After deployment check redirects, 404s, sitemap links, canonicals, HTTPS, login paths, lead flow and social images. Use Schema.org Validator and Google Rich Results Test against the approved public pages. Compare organic impressions and click-through rate in Search Console, session acquisition and AI referrals where referral sources are available, demo success per session, selected packages and field Core Web Vitals.

## Verification commands

```sh
yarn typecheck
yarn lint
yarn test
yarn build
yarn playwright install chromium
yarn test:e2e
yarn audit --registry https://registry.npmjs.org
```

Playwright defaults to bundled Chromium. Use PLAYWRIGHT_CHANNEL=chrome to use installed Chrome. TEST_APP_PORT and TEST_FIXTURE_PORT can move the two local test servers if the defaults are occupied. See [the verification report](VERIFICATION.md) for results and launch dependencies.
