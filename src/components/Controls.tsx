"use client";

import { useRouter } from "next/navigation";

const GENRES = [
  { id: "28", name: "Action" },
  { id: "16", name: "Animation" },
  { id: "35", name: "Comedy" },
  { id: "18", name: "Drama" },
  { id: "27", name: "Horror" },
  { id: "878", name: "Science Fiction" },
  { id: "53", name: "Thriller" },
];

const SORTS = [
  { value: "rating", label: "Highest rated" },
  { value: "newest", label: "Newest" },
  { value: "title", label: "Title A to Z" },
];

const LAYOUTS = [
  { value: "rated", label: "Size by rating" },
  { value: "uniform", label: "Uniform grid" },
  { value: "swipe", label: "Swipe stack" },
];

type ControlsProps = {
  genre: string;
  sort: string;
  layout: string;
};

const selectClass =
  "rounded-md border border-zinc-300 bg-white px-3 py-2 text-black dark:border-zinc-700 dark:bg-zinc-900 dark:text-white";

export default function Controls({ genre, sort, layout }: ControlsProps) {
  const router = useRouter();

  function update(next: { genre?: string; sort?: string; layout?: string }) {
    const params = new URLSearchParams({ genre, sort, layout, ...next });
    router.push(`/?${params.toString()}`);
  }

  return (
    <div className="mb-6 flex flex-wrap gap-4">
      <label className="flex flex-col gap-1 text-sm font-medium">
        Genre
        <select value={genre} onChange={(e) => update({ genre: e.target.value })} className={selectClass}>
          {GENRES.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1 text-sm font-medium">
        Sort by
        <select value={sort} onChange={(e) => update({ sort: e.target.value })} className={selectClass}>
          {SORTS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1 text-sm font-medium">
        Layout
        <select value={layout} onChange={(e) => update({ layout: e.target.value })} className={selectClass}>
          {LAYOUTS.map((l) => (
            <option key={l.value} value={l.value}>
              {l.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
