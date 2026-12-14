# Marquee

A small web app that pulls movies from [The Movie Database (TMDB)](https://www.themoviedb.org/) and shows them in a grid of cards.

Built with Next.js (App Router), React, TypeScript and Tailwind CSS.

## Setup

You need Node.js 20 or newer.

1. Copy the example env file and add the TMDB API key:

   ```bash
   cp .env.example .env.local
   ```

   Then set `TMDB_API_KEY` in `.env.local`. The key is only read on the server, so it never reaches the browser.

2. Install and start:

   ```bash
   npm i && npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script          | What it does                                   |
| --------------- | ---------------------------------------------- |
| `npm start`     | Starts the dev server (same as `npm run dev`)  |
| `npm run build` | Builds the app for production                  |
| `npm run serve` | Serves the production build                    |
| `npm run lint`  | Runs ESLint                                    |

`npm start` runs the dev server so the project works with `npm i && npm start` and no build step.

## Decisions

_To be filled in: filter, sort, card layout, and what I'd do next with more time._
