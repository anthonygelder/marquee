import type { Movie } from "@/lib/tmdb";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

type MovieCardProps = {
  movie: Movie;
  sized: boolean;
  grow?: boolean;
};

export default function MovieCard({ movie, sized, grow = true }: MovieCardProps) {
  const posterUrl = movie.poster_path ? `${IMAGE_BASE}${movie.poster_path}` : null;
  const year = movie.release_date.slice(0, 4);
  const big = sized && movie.vote_average >= 8;

  return (
    <article
      tabIndex={0}
      className={`group relative overflow-hidden rounded-lg bg-zinc-900 shadow transition duration-200 hover:z-10 hover:shadow-xl focus-visible:z-10 ${
        grow ? "hover:scale-105 focus-visible:scale-105" : ""
      } ${big ? "col-span-2 row-span-2" : ""}`}
    >
      {posterUrl ? (
        <img
          src={posterUrl}
          alt={`Poster for ${movie.title}`}
          className="aspect-[2/3] w-full object-cover"
        />
      ) : (
        <div className="flex aspect-[2/3] items-center justify-center bg-zinc-700 p-4 text-center text-white">
          {movie.title}
        </div>
      )}

      <div className="p-3 text-white">
        <h2 className={`truncate font-semibold ${big ? "text-lg" : ""}`}>{movie.title}</h2>
        <p className="text-sm text-zinc-300">
          ★ {movie.vote_average.toFixed(1)} · {year}
        </p>
      </div>

      <div className="absolute inset-0 overflow-y-auto bg-black/80 p-4 text-sm text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
        {movie.overview}
      </div>
    </article>
  );
}
