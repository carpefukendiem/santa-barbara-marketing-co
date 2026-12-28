# Lead integrations

All contact forms POST to `/api/lead`. The handler validates with Zod (`lib/schemas.ts`), rejects honeypot fills (`company website`), rejects submissions faster than 3 seconds, and rate-limits by IP in memory (5 per minute). For multiple Vercel instances, swap `lib/rateLimit.ts` for Upstash Redis using the same `rateLimit(key)` signature.

Never log emails, phone numbers, or messages in production. Provider API keys stay server-side.

## GoHighLevel (primary)

Set `GHL_PRIVATE_TOKEN` and `GHL_LOCATION_ID` in the Worker/Vercel environment for CRM sync. The Santa Barbara Marketing Co. location id is `yDnbD2jIOGjslYuMeUok`. Booking uses the active calendar `https://link.sbmc.io/widget/booking/uWQ1f6dLxRJidjeDn7Cx`. Override with `NEXT_PUBLIC_GHL_CALENDAR_ID` / `NEXT_PUBLIC_GHL_BOOKING_URL` if the calendar is replaced. If the iframe fails, the page links to the public scheduling URL and the contact email.

Every validated lead is written first to Supabase table `sbmc_lead_submissions` (apply `supabase/migrations/20261228_sbmc_lead_submissions.sql`; needs `SUPABASE_URL` and `SUPABASE_ANON_KEY`). If `GHL_PRIVATE_TOKEN` or `GHL_LOCATION_ID` is missing, `/api/lead` returns HTTP 503. If the CRM API call fails, it returns HTTP 502. The visitor is told to call (805) 307-7600 or email `info@sbmc.io`. Optional `FAILURE_ALERT_WEBHOOK_URL` and `FAILURE_ALERT_WEBHOOK_SECRET` receive a JSON alert for those failures.

On submit, the API upserts a contact at `POST https://services.leadconnectorhq.com/contacts/upsert` (Version `2021-07-28`) and creates an opportunity on the pipeline.

Create a custom field named `message` in the subaccount if it does not already exist. Incoming form messages are written to that field.

Tags applied:

- `website-lead`
- page slug (from the submitting path)
- interest: `interest-digital` / `interest-print` / `interest-both` / `interest-unsure`
- print service pages also receive `interest-print`

### Print pipeline stage

Create a Print stage in the subaccount pipeline. Set `GHL_PRINT_STAGE_ID` so print-tagged leads (`interest-print` or `interest-both`) land on that stage. If unset, all opportunities use `GHL_PIPELINE_STAGE_ID`.

If the CRM API errors, `/api/lead` does not return `{ ok: true }`. The backup row is marked `failed` when the update RPC is available.

Booking uses the calendar iframe on `/book-a-call` and in the desktop modal (`https://link.sbmc.io/widget/booking/uWQ1f6dLxRJidjeDn7Cx` plus `form_embed.js` for height). Set calendar colors to navy `#0B1F33` and terracotta `#C4472E`.

## Stripe Checkout (The Local Lead Plan)

`POST /api/checkout` creates a Stripe Checkout Session (`mode: subscription`) for the Local Lead Plan: monthly (`$297`, `price_1UYAa9CxPOau7mkvKDQqCtw0`) or annual (`$2,970`, `price_1UYAYnCxPOau7mkv23BByTvT`). Optional Voice AI (`$99/mo`) and Chat AI (`$29/mo`) are separate from that price. Monthly checkouts put the selected add-ons on the same subscription. Annual checkouts charge only the annual price in Checkout, because Stripe cannot mix intervals. After `checkout.session.completed`, the webhook creates a second monthly subscription for the selected add-ons on the same customer and payment method (`idempotencyKey` `addon-sub-{session id}`). The Get Started page (`/get-started`) sends the visitor to Stripe-hosted checkout. `success_url` is `https://www.sbmc.io/get-started/started?session_id={CHECKOUT_SESSION_ID}` and `cancel_url` is `https://www.sbmc.io/get-started?checkout=cancelled`. Fulfillment is **not** the success page. `/api/stripe/webhook` enrolls the contact when payment succeeds.

Checkout Session `metadata` and `subscription_data.metadata` include `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `gclid`, and `first_landing_page`. The same keys are sent as CRM contact custom fields on the book-a-call/contact form, on checkout start (tag `805-system-checkout-started`), and on the paid webhook. Selected add-ons are also tagged `voice-ai-addon` and `chat-ai-addon`. An unset add-on price id hides that add-on.

In Stripe Dashboard:

1. Add a restricted API key (`rk_`) with Checkout Sessions, Products, Prices, Customers, Subscriptions, Invoices, and Charges read/write as needed. Store it as the Vercel sensitive env var `STRIPE_SECRET_KEY`.
2. Add a webhook endpoint `https://www.sbmc.io/api/stripe/webhook` for:
   - `checkout.session.completed`
   - `checkout.session.async_payment_succeeded`
   - `checkout.session.async_payment_failed`
   - `invoice.paid`
   - `invoice.payment_failed`
   - `customer.subscription.deleted`
   - `charge.refunded`
   - `charge.dispute.created`
   - `radar.early_fraud_warning.created`
3. Put the signing secret in `STRIPE_WEBHOOK_SECRET`.
4. Enable the [Customer Portal](https://dashboard.stripe.com/settings/billing/portal) so receipts and cancellation work from Stripe’s email.
5. If you will charge across states, set up [Stripe Tax registrations](https://docs.stripe.com/billing/taxes/collect-taxes.md) before turning tax on. This integration does not enable `automatic_tax` until that is done.

Optional env:

- `STRIPE_PRICE_MONTHLY` / `STRIPE_PRICE_ANNUAL` — pin existing Price ids. If unset, the first checkout creates one Product for The Local Lead Plan with monthly and annual Prices (`lookup_key` `805_system_monthly` / `805_system_annual`).
- `GHL_PAID_WORKFLOW_ID` — workflow to start after a successful first payment
- `GHL_PAID_STAGE_ID` — pipeline stage for the paid opportunity

Paid contacts receive tags `website-client`, `805-system`, `805-system-monthly` or `805-system-annual`, and `805-system-paid` (or `failed` / `cancelled` / `refunded` / `disputed`).

## Fallback `LEAD_PROVIDER`

| Value | Class | Required env |
| --- | --- | --- |
| `console` (default) | `ConsoleProvider` | none |
| `webhook` | `WebhookProvider` | `LEAD_WEBHOOK_URL` |
| `resend` | `ResendProvider` | `RESEND_API_KEY`, `LEAD_NOTIFY_EMAIL` |

`NEXT_PUBLIC_PHONE` (or `NEXT_PUBLIC_CONTACT_PHONE`) renders tel links only when set. `NEXT_PUBLIC_GHL_CHAT_WIDGET_ID` loads the chat widget only when set.

See `.env.example` for the full list.
