import { Suspense } from "react";
import  {getMovies, type Movie} from "@/lib/tmdb";
import MovieCard from "@/components/MovieCard";

export default function Home(props: PageProps<"/">) {
    return (
        <main className="mx-auto max-w-6xl p-6">
            <Suspense fallback={<p>Loading…</p>}>
                <MovieResults searchParams={props.searchParams} />
            </Suspense>
        </main>
    );
}

type SortKey = "rating" | "newest" | "title";

function sortMovies(movies: Movie[], sort: SortKey): Movie[] {
    const copy = [...movies];
    if (sort === "rating") return copy.sort((a, b) => b.vote_average - a.vote_average);
    if (sort === "newest") return copy.sort((a, b) => b.release_date.localeCompare(a.release_date));
    return copy.sort((a, b) => a.title.localeCompare(b.title));
}

async function MovieResults({ searchParams }: { searchParams: PageProps<"/">["searchParams"] }) {
    const params = await searchParams;
    const genre = typeof params.genre === "string" ? params.genre : "35";
    const movies = sortMovies(await getMovies(genre), "rating");

    return (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
            ))}
        </div>
    );
}