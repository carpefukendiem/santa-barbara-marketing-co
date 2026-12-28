# Santa Barbara Marketing Co.

Production website for [www.sbmc.io](https://www.sbmc.io) — a full-service digital marketing agency serving Santa Barbara, Goleta, Montecito, and Carpinteria. The live canonical host is `https://www.sbmc.io`.

## Stack

- Next.js (App Router) + TypeScript (strict)
- Tailwind CSS v4
- React Server Components by default
- react-hook-form + Zod for forms
- lucide-react for generic UI icons only
- Deployed on Vercel

## Prerequisites

- Node 20 or 22 recommended (the project also runs on Node 21)
- npm

## Install, develop, build

```bash
npm install
npm run prepare-assets   # if you replaced files in public/images/raw/
npm run dev
npm run lint
npm run build
npm start
```

## Deploy to Vercel

Import the GitHub repo. Canonical and Open Graph URLs use `https://www.sbmc.io` from `SITE_URL`. `NEXT_PUBLIC_SITE_URL` is not read. Add the env vars from `.env.example` as you enable analytics and a lead provider. Do not commit `.env*.local`.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | Not read. Canonicals use `SITE_URL` (`https://www.sbmc.io`). Set this in Vercel to the same origin if you keep the variable. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | No | Overrides `info@sbmc.io` |
| `NEXT_PUBLIC_PHONE` | No | If unset, no tel links render. `NEXT_PUBLIC_CONTACT_PHONE` is an alias. |
| `NEXT_PUBLIC_GA4_MEASUREMENT_ID` | No | Loads GA4 when set. Unset loads nothing and event calls no-op. |
| `NEXT_PUBLIC_GTM_ID` | No | Defaults to `GTM-5FK5H5BS` (installed on www.sbmc.io). Set only to swap containers. |
| `GHL_PRIVATE_TOKEN` | For lead capture | Private Integration token for contacts/opportunities |
| `GHL_LOCATION_ID` | For lead capture | CRM subaccount location ID |
| `NEXT_PUBLIC_GHL_CALENDAR_ID` | No | Booking widget id; defaults to `uWQ1f6dLxRJidjeDn7Cx` |
| `NEXT_PUBLIC_GHL_BOOKING_URL` | No | Public scheduling URL; defaults to `https://link.sbmc.io/widget/booking/uWQ1f6dLxRJidjeDn7Cx` |
| `FAILURE_ALERT_WEBHOOK_URL` | No | JSON POST target when lead, checkout, or Stripe webhook delivery fails |
| `FAILURE_ALERT_WEBHOOK_SECRET` | No | Bearer token sent with failure alerts |
| `GHL_PIPELINE_ID` | No | Opportunity pipeline |
| `GHL_PIPELINE_STAGE_ID` | No | Default opportunity stage |
| `GHL_PRINT_STAGE_ID` | No | Print-tagged leads use this stage when set |
| `NEXT_PUBLIC_GHL_CHAT_WIDGET_ID` | No | Chat widget; omitted when unset |
| `STRIPE_SECRET_KEY` | For checkout | Restricted Stripe key (`rk_`) for Local Lead Plan subscriptions |
| `STRIPE_WEBHOOK_SECRET` | For checkout | Webhook signing secret for `/api/stripe/webhook` |
| `STRIPE_PRICE_MONTHLY` / `STRIPE_PRICE_ANNUAL` | No | Pin Price ids; otherwise created on first checkout |
| `GHL_PAID_WORKFLOW_ID` | No | Workflow started after a successful payment |
| `GHL_PAID_STAGE_ID` | No | Pipeline stage for paid Local Lead Plan opportunities |
| `LEAD_PROVIDER` | No | Fallback if GHL fails: `console`, `webhook`, `resend` |
| `LEAD_WEBHOOK_URL` | If webhook | JSON POST destination |
| `RESEND_API_KEY` / `LEAD_NOTIFY_EMAIL` | If resend | Stub until implemented |

Create a custom field named `message` in the CRM subaccount if it does not exist. Booking uses `https://link.sbmc.io/widget/booking/uWQ1f6dLxRJidjeDn7Cx`. `/api/lead` requires `GHL_PRIVATE_TOKEN` and `GHL_LOCATION_ID`; apply `supabase/migrations/20261228_sbmc_lead_submissions.sql` so validated leads are backed up before CRM delivery.

See [docs/INTEGRATIONS.md](docs/INTEGRATIONS.md) and [docs/ANALYTICS.md](docs/ANALYTICS.md).

## Prospect demos (`/demos`)

Private, noindex preview sites for local businesses live under `/demos/<slug>`. The `/demos` index lists every entry in `data/demos/` automatically — there is no separate hand-maintained link list.

To add a demo so it appears on the index and at `/demos/<slug>`:

1. Add `data/demos/<slug>.ts` with `DemoData` (include `listingDescription`, `category`, and `city`).
2. Register it in `data/demos/index.ts`.
3. Wire the page component in `app/demos/[slug]/page.tsx`.

Unfinished prospects stay off the index by not being registered. `/demos` and `/demos/*` are noindex/nofollow (metadata + `X-Robots-Tag`) and disallowed in `robots.txt`. Do not add them to the sitemap.

## How to edit content

| File | What it controls |
| --- | --- |
| `data/site.ts` | Name, URL, email, phone, geo, social, contact details |
| `data/demos/` | Prospect demo registry + `/demos` index |
| `data/navigation.ts` | Header, mega menu, footer, breadcrumbs |
| `data/services.ts` | Digital marketing service pages |
| `data/a-la-carte-services.ts` | White-glove / à la carte offers and checkout URL slots |
| `data/printServices.ts` | Print & apparel service pages and hub |
| `data/locations.ts` | City landing pages |
| `data/industries.ts` | Industry pages |
| `data/resources.ts` | Articles (`status: 'published'` vs `'planned'`) |
| `data/faqs.ts` | Shared FAQ pool |
| `data/images.ts` | Photo paths, alt, dimensions, `needsHighRes` |
| `data/testimonials.ts` | Empty until permissioned quotes exist |
| `data/caseStudies.ts` | Empty until verified work exists |
| `data/trust.ts` | Capability strip; optional “no long-term contracts” line |

## How to replace images

See [docs/ASSET-REPLACEMENT.md](docs/ASSET-REPLACEMENT.md). Served photography lives in `public/images/photos/`. To regenerate those files from new originals, put them in `public/images/bg/` and run `npm run prepare-assets`.

Brand icons are inline SVG in `components/icons/` and should not be swapped back to the 70×70 rasters.

## How to add a service, location, industry, article, or case study

1. Add a typed object to the matching `data/` file.
2. Services, locations, and industries are picked up by `generateStaticParams`.
3. Resources need `status: 'published'` and a full `body` to appear in the sitemap and index.
4. Case studies stay unpublished until numbers are verified and the client has approved. `/work` is designed to look complete with an empty list.

## SEO

- `lib/seo.ts` `buildMetadata()` on every page
- `app/sitemap.ts` generated from data (planned articles excluded)
- `app/robots.ts`
- JSON-LD via `lib/schema.ts` and `components/seo/JsonLd.tsx`
- No `aggregateRating` or `review` without permissioned data. NAP lives in `data/site.ts` and LocalBusiness / Organization JSON-LD.

## Asset pipeline

```bash
npm run prepare-assets
```

Copies photos, strips cream/white mattes from decorative overlays, circular-masks the logo, and writes favicons plus the default Open Graph image.

## Content roadmap (do not build thin doorway pages)

Planned articles (`status: 'planned'`): Santa Barbara SEO guide, local ranking factors, Google reviews, why the website is not getting leads, Goleta Local SEO, restaurant marketing, 805 home services, speed-to-lead systems.

Phase-2 locations (only when there is real demand and unique copy): Summerland, Isla Vista, Hope Ranch, Santa Ynez, Ventura, Oxnard, plus per-city SEO clones. Those are how the competition fell into doorway pages.

## Known limitations

- **Testimonials, case studies, and partner logos are empty on purpose.** Do not invent them. Sections hide until real data exists.
- **Legal pages are starter content.** They are flagged for attorney review on the pages and here.
- **Pricing figures are not published as a rate card.** Service pages explain what drives cost. Confirm ranges with the business before putting dollars on the site. Competitive research suggests publishing starting ranges is an advantage once they are real.

## Legal note

Privacy, terms, and accessibility pages open with: this is starter content and has not been reviewed by an attorney. Have it reviewed before launch.
