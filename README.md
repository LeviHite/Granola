# Granola (prototype)

**Granola** is a mobile-first concept for local recommendations where the unit of content is an **Ideal Day** — a curated itinerary for one town, not a single review or pin.

Working-name alternates shown in the UI: **Daytrip**, **Townpath**.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Leaflet + OpenStreetMap tiles (no API key)
- Mock seed data + in-memory React state (no backend)

## Run locally

```bash
cd granola
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — layout is optimized for ~420px width (phone).

## Screens

| Route | Description |
|-------|-------------|
| `/` | Discover feed + search/filter by town |
| `/city/[slug]` | Town page with map, pins, ideal day cards |
| `/day/[id]` | Full itinerary + route map |
| `/create` | Multi-step create flow |
| `/friends` | Following feed + suggestions |
| `/profile/[id]` | User profile + their ideal days |

## Seed data

3 towns (Asheville, Bend, Burlington), 5 users, 6 ideal days, 14 stops.

## Deploy

Static-friendly dev prototype. For a quick deploy:

```bash
npm run build
npm start
```

Or deploy to Vercel as a standard Next.js app.
