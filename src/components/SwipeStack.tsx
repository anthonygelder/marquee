"use client";

import { useState, type PointerEvent } from "react";
import type { Movie } from "@/lib/tmdb";
import MovieCard from "@/components/MovieCard";

const SWIPE_DISTANCE = 100; // px you have to drag before a card flies away
const FLY_OUT = 600; // px a card travels when it leaves
const ANIMATION_MS = 300;

type SwipeStackProps = {
  movies: Movie[];
};

export default function SwipeStack({ movies }: SwipeStackProps) {
  const [index, setIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [startX, setStartX] = useState<number | null>(null);
  const [leaving, setLeaving] = useState(false);

  // The top card plus the two behind it, wrapping around at the end.
  const visible = [0, 1, 2]
    .slice(0, Math.min(3, movies.length))
    .map((offset) => movies[(index + offset) % movies.length]);

  function flyAway(direction: 1 | -1) {
    setLeaving(true);
    setDragX(direction * FLY_OUT);
    setTimeout(() => {
      setIndex((i) => (i + 1) % movies.length);
      setDragX(0);
      setLeaving(false);
    }, ANIMATION_MS);
  }

  function goBack() {
    setIndex((i) => (i - 1 + movies.length) % movies.length);
  }

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (leaving) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setStartX(e.clientX);
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (startX === null) return;
    setDragX(e.clientX - startX);
  }

  function onPointerUp() {
    if (startX === null) return;
    setStartX(null);
    if (Math.abs(dragX) > SWIPE_DISTANCE) {
      flyAway(dragX > 0 ? 1 : -1);
    } else {
      setDragX(0); // not far enough, snap back
    }
  }

  return (
    <div className="flex flex-col items-center gap-4 py-4">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        {index + 1} of {movies.length}. Drag the card left or right.
      </p>

      <div className="grid w-64 grid-cols-1 sm:w-72">
        {visible
          .map((movie, depth) => {
            const isTop = depth === 0;
            const transform = isTop
              ? `translateX(${dragX}px) rotate(${dragX / 15}deg)`
              : `translateY(${depth * 10}px)`;

            return (
              <div
                key={movie.id}
                className={`col-start-1 row-start-1 min-w-0 select-none ${isTop ? "cursor-grab touch-none active:cursor-grabbing" : "pointer-events-none"}`}
                style={{
                  transform,
                  zIndex: 10 - depth,
                  opacity: isTop && leaving ? 0 : 1,
                  transition: startX !== null ? "none" : `transform ${ANIMATION_MS}ms ease, opacity ${ANIMATION_MS}ms ease`,
                }}
                onPointerDown={isTop ? onPointerDown : undefined}
                onPointerMove={isTop ? onPointerMove : undefined}
                onPointerUp={isTop ? onPointerUp : undefined}
                onPointerCancel={isTop ? onPointerUp : undefined}
                onDragStart={(e) => e.preventDefault()}
              >
                <MovieCard movie={movie} sized={false} grow={false} />
              </div>
            );
          })
          .reverse()}
      </div>

      <div className="mt-4 flex gap-3">
        <button
          onClick={goBack}
          disabled={leaving}
          className="rounded-md border border-zinc-300 px-4 py-2 text-sm transition hover:bg-zinc-100 active:scale-95 dark:border-zinc-700 dark:hover:bg-zinc-800"
        >
          ← Back
        </button>
        <button
          onClick={() => flyAway(1)}
          disabled={leaving}
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm text-white transition hover:bg-zinc-700 active:scale-95 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
