"use client";

import { useEffect } from "react";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto w-full max-w-6xl p-6">
      <h1 className="text-2xl font-bold">Couldn&apos;t load movies</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        Something went wrong talking to The Movie Database. Check that TMDB_API_KEY is set in .env.local, then try again.
      </p>
      <button
        onClick={() => retry()}
        className="mt-4 rounded-md bg-zinc-900 px-4 py-2 text-white transition hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
      >
        Try again
      </button>
    </main>
  );
}
