# Brownsville Forklift Rental

Commercial lead-generation site for forklift, telehandler, and warehouse equipment rentals serving Brownsville, TX, the Port of Brownsville, and the Rio Grande Valley industrial corridor.

Canonical domain: [https://brownsvilleforkliftrental.com](https://brownsvilleforkliftrental.com)

## Local development

```bash
npm install
cp .env.example .env.local   # optional; or export the variables below
npm run dev
```

Required for lead persistence:

- `DATABASE_URL` — Postgres connection string

Optional:

- `ADMIN_PASSWORD` — unlocks `/admin/leads`
- `LEAD_WEBHOOK_URL` — POST every new lead as JSON
- `NEXT_PUBLIC_PHONE_NUMBER` / `NEXT_PUBLIC_PHONE_DISPLAY` — optional override for the live tracking number
- `PHONE_NUMBER` / `PHONE_DISPLAY` — runtime aliases if public vars are not available at request time
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` — optional override for the GA4 Measurement ID

The site defaults to `(956) 300-2941` (`tel:+19563002941`) in the header, mobile click-to-call bar, page CTAs, quote page, footer, and LocalBusiness JSON-LD. Set the phone environment variables only when you need to replace that number.

Google Analytics 4 loads on public pages with Measurement ID `G-B6YV2TFWM6` unless `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set. `/admin` routes are excluded. Successful quote submissions send a `generate_lead` event, and `tel:` link clicks send `phone_call_click`.

## Lead dashboard

Open `/admin/leads`. If `ADMIN_PASSWORD` is unset, the page shows a setup note and the admin APIs stay locked.

## Grok Build Apps

This project declares managed Postgres in `cursor-app.json` and ships SQL in `migrations/`. After publish, add `ADMIN_PASSWORD` and any phone or webhook secrets in the Apps dashboard.

## Scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm start` — production server
- `npm run typecheck` — TypeScript check
- `npm run lint` — ESLint
