# Aurevia Stays — frontend mockup

Next.js 15 (App Router) · TypeScript · Tailwind v4 · Motion · GSAP/ScrollTrigger · Lenis · React Three Fiber.

```
npm install
npm run dev     # http://localhost:3000
npm run build && npm run lint
```

## SEO & metadata

There is no static `index.html` — Next.js App Router builds the HTML document from `src/app/layout.tsx` and each `page.tsx`.

| Piece | Where |
| --- | --- |
| Titles, descriptions, canonical, Open Graph, Twitter | `src/lib/seo.ts` → `pageMetadata()` on every route |
| Root HTML head defaults, icons, robots | `src/app/layout.tsx` |
| Sitemap | `src/app/sitemap.ts` → `/sitemap.xml` |
| Robots | `src/app/robots.ts` → `/robots.txt` |
| Web app manifest | `src/app/manifest.ts` → `/manifest.webmanifest` |
| Dynamic OG cards | `src/app/og/route.tsx` → `/og?title=…` |
| JSON-LD (Organization, WebSite, FAQ, destinations) | `src/components/seo/JsonLd.tsx` |

**Indexing:** preview / staging stay `noindex`. Production indexes when `VERCEL_ENV=production` or `NEXT_PUBLIC_SITE_ENV=production`. Demo property pages stay `noindex` until real listings replace them.

## Before launch
- **Logo:** place the official file at `public/brand/aurevia-logo.webp` (a text placeholder shows until then).
- **Real data:** replace the demo entries in `src/lib/data.ts` (names, photos, capacities, amenities, event policy).
- **Links:** set `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_INSTAGRAM_URL`, Google review URLs, GA4 and Search Console in `.env` (see `.env.example`).
- **Search Console:** set `NEXT_PUBLIC_GSC_VERIFICATION`, then submit `https://your-domain/sitemap.xml`.

## Integrations
Contracts live in `src/services/types.ts`; demo implementations in `src/services/index.ts`.
Atlas PMS is the single authority for availability and reservations. Google Calendar only mirrors PMS bookings.
All secrets stay server-side; the browser only ever calls our own API.
