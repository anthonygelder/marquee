import { Suspense } from "react";
import { getMovies, type Movie } from "@/lib/tmdb";
import MovieCard from "@/components/MovieCard";
import Controls from "@/components/Controls";

type SortKey = "rating" | "newest" | "title";
type Layout = "rated" | "uniform" | "swipe";
type SearchParams = PageProps<"/">["searchParams"];

const GRID_CLASS = "grid grid-flow-dense grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5";

function readParam(value: string | string[] | undefined, fallback: string): string {
  return typeof value === "string" ? value : fallback;
}

function sortMovies(movies: Movie[], sort: SortKey): Movie[] {
  const copy = [...movies];
  if (sort === "rating") return copy.sort((a, b) => b.vote_average - a.vote_average);
  if (sort === "newest") return copy.sort((a, b) => b.release_date.localeCompare(a.release_date));
  return copy.sort((a, b) => a.title.localeCompare(b.title));
}

export default function Home(props: PageProps<"/">) {
  return (
    <main className="mx-auto w-full max-w-6xl p-6">
      <header className="mb-6">
        <h1 className="text-3xl font-bold">Marquee</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Popular movies from The Movie Database. Pick a genre, sort them, and hover a card for the plot.
        </p>
      </header>
      <Suspense fallback={<GridSkeleton />}>
        <MovieResults searchParams={props.searchParams} />
      </Suspense>
    </main>
  );
}

function GridSkeleton() {
  return (
    <div className={GRID_CLASS}>
      {Array.from({ length: 10 }, (_, i) => (
        <div key={i} className="aspect-[2/3] animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-800" />
      ))}
    </div>
  );
}

async function MovieResults({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const genre = readParam(params.genre, "35");
  const sort = readParam(params.sort, "rating") as SortKey;
  const layout = readParam(params.layout, "rated") as Layout;
  const movies = sortMovies(await getMovies(genre), sort);

  return (
    <>
      <Controls genre={genre} sort={sort} layout={layout} />
      {movies.length === 0 ? (
        <p className="text-zinc-600 dark:text-zinc-400">No movies found for this genre.</p>
      ) : layout === "swipe" ? (
        <SwipeRow movies={movies} />
      ) : (
        <div className={GRID_CLASS}>
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} sized={layout === "rated"} />
          ))}
        </div>
      )}
    </>
  );
}

function SwipeRow({ movies }: { movies: Movie[] }) {
  return (
    <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-6 py-4">
      {movies.map((movie) => (
        <div key={movie.id} className="w-64 shrink-0 snap-center sm:w-72">
          <MovieCard movie={movie} sized={false} />
        </div>
      ))}
    </div>
  );
}
