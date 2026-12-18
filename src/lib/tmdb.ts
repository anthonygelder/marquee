import { cacheLife } from "next/cache";

export type Movie = {
  id: number;
  title: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  overview: string;
};

type DiscoverResponse = {
  page: number;
  results: Movie[];
};

export async function getMovies(genre: string): Promise<Movie[]> {
  "use cache";
  cacheLife("hours");

  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) {
    throw new Error("Missing TMDB_API_KEY. Copy .env.example to .env.local and add the key.");
  }

  const url = new URL("https://api.themoviedb.org/3/discover/movie");
  url.searchParams.set("api_key", apiKey);
  url.searchParams.set("page", "1");
  url.searchParams.set("with_genres", genre);
  url.searchParams.set("vote_count.gte", "100");

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`TMDB request failed: ${res.status}`);
  }
  const data: DiscoverResponse = await res.json();
  return data.results;
}
