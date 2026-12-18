export type Movie = {
    id: number;
    title: string;
    poster_path: string | null;
    vote_average: number;
    release_date: string;
    vote_count: number;
    overview: string;
};

type DiscoverResponse = {
    page: number;
    results: Movie[]
};

import { cacheLife } from "next/cache";

export async function getMovies(genre: string): Promise<Movie[]> {
    "use cache";
    cacheLife("hours");

    const url = new URL("https://api.themoviedb.org/3/discover/movie");
    url.searchParams.set("api_key", process.env.TMDB_API_KEY ?? "");
    url.searchParams.set("with_genres", genre);
    url.searchParams.set("vote_count.gte", "100");

    const res = await fetch(url);
    if (!res.ok) throw new Error(`TMDB request failed: ${res.status}`);
    const data: DiscoverResponse = await res.json();
    return data.results;
}