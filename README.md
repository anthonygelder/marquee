# Marquee

A small web app that pulls movies from [The Movie Database (TMDB)](https://www.themoviedb.org/) and shows them in a grid of cards.

Built with Next.js (App Router), React, TypeScript and Tailwind CSS.

## What it does

- Fetches page 1 of TMDB's `/discover/movie`, filtered by genre in the API request (`with_genres`), and only movies with at least 100 votes.
- Sorts the results by rating, release date or title.
- Shows each movie as a card with its poster, title, rating and year. Hovering or tabbing to a card zooms it and shows the plot.
- Genre, sort and layout live in the URL (for example `/?genre=28&sort=newest&layout=uniform`), so any view can be shared or bookmarked.
- Three layouts: a grid where movies rated 8 or higher get bigger cards, a uniform grid, and a swipe stack you can drag through one card at a time.
- A loading skeleton while movies load, and an error page if TMDB can't be reached or the key is missing.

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
