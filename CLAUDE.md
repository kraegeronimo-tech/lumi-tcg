# Lumi TCG

Pokemon TCG AI analyst powered by Claude. Search cards, check prices, and get analysis from "Lumi" -- a goth anime professor with dry wit and dark academia vibes.

## Tech Stack

- React 19 + Vite 6 + Tailwind CSS 4
- Anthropic Claude Haiku 4.5 (AI chat via serverless API functions)
- TCGdex API (card data and prices -- api.tcgdex.net/v2/en)
- Single-page app (no router)

## Setup

```bash
git clone https://github.com/kraegeronimo-tech/lumi-tcg.git
cd lumi-tcg
npm install
npm run dev
```

## Environment Variables

Create a `.env` file in the project root:

```
ANTHROPIC_API_KEY=your_anthropic_api_key_here
```

> Note: `ANTHROPIC_API_KEY` is only used by the serverless API functions (`api/` directory) on Vercel. Local dev uses TCGdex directly for card data.

## Deployment

```bash
npx vercel --prod
```

**Vercel URL:** https://lumi-tcg.vercel.app

## API Functions

- `api/cards.js` -- Card search (TCGdex)
- `api/trending.js` -- Price movers and set data (TCGdex)
- `api/chat.js` -- Claude-powered chat (Anthropic API)

## Key Notes

- TCGdex is a free, MIT-licensed API. No API key required for card data.
- The pokemontcg.io API is dead (404s on all endpoints). Do not use it.
- The Lumi character has a specific personality: goth, dark academia, dry wit, Pokemon TCG price analyst.
- Theme: Dark void/obsidian background, violet accents, Crimson Pro (headings) + Inter (body).
