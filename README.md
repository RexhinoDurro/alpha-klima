# Alpha Klima website

Next.js 16 site for Alpha Klima, air-conditioner sales and installation in Tirana
(Bulevardi i Ri, Rruga Karl Gega). Albanian first (`/sq`), English second (`/en`).
Built with the same structure and rules as the Direkt Marketing site. Read `docs/DESIGN.md`
before changing anything.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Self-hosting: `docker compose up -d --build` (see `docker-compose.yml`).

## Before launch (TODO(client))

- Domain: `NEXT_PUBLIC_SITE_URL` (alphaklima.al if free; alpha-klima.com belongs to another company).
- Quote form delivery: set `LEAD_WEBHOOK_URL` (Make, Zapier, n8n, a Telegram bot...). Without it
  production asks visitors to call or use WhatsApp.
- Confirm with the owner: opening hours (Google says 24 hours), warranty terms, NIPT, email.
- Original logo file, if the owner has one (the current wordmark is redrawn from the shop sign).

## Content

- Business facts: `src/content/site.ts`
- Google reviews (quoted as written): `src/content/reviews.ts`
- Copy: `src/i18n/dictionaries/sq.ts` and `en.ts`
- Media registry and stock video sources: `src/content/media.ts`
- Mockups: `python3 scripts/mockups/build.py` (headless Chrome) writes `public/mockups/*.webp`
