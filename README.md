# Countries Explorer

A simple React app that fetches and displays country data with a live search filter.

## How to run

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

## API used

[REST Countries](https://restcountries.com/) — `GET /v3.1/all`

- No API key required
- Returns stable, well-structured JSON (name, flag, population, region, capital)
- The `?fields=` query param keeps the payload small

## Extra feature: live search

Typing in the search bar filters the country list client-side by country name. No library needed — a single `Array.filter` on the already-fetched data. I chose search over, say, sorting because it's the most natural interaction for a list of 250 items: users want to jump directly to a country, not scroll.

## What I'd add with more time

- Region dropdown filter (complement to the text search)
- Pagination or virtual scrolling for performance on slower devices
