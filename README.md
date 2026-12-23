# Aurevia Stays — frontend mockup

Next.js 15 (App Router) · TypeScript · Tailwind v4 · Motion · GSAP/ScrollTrigger · Lenis · React Three Fiber.

```
npm install
npm run dev     # http://localhost:3000
npm run build && npm run lint
```

## Before launch
- **Logo:** place the official file at `public/brand/aurevia-logo.webp` (a text placeholder shows until then).
- **Real data:** replace the demo entries in `src/lib/data.ts` (names, photos, capacities, amenities, event policy).
- **Links:** set `NEXT_PUBLIC_INSTAGRAM_URL`, Google review URLs, GA4 and Search Console in `.env` (see `.env.example`).
- **Indexing:** the site is `noindex` unless `NEXT_PUBLIC_SITE_ENV=production` (or `VERCEL_ENV=production`).

## Integrations
Contracts live in `src/services/types.ts`; demo implementations in `src/services/index.ts`.
Atlas PMS is the single authority for availability and reservations. Google Calendar only mirrors PMS bookings.
All secrets stay server-side; the browser only ever calls our own API.
