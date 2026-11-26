import PostCard from "@/components/post-card";
import { MovieType } from "@/types/global";
import { Suspense } from "react";

export default function Search({
  searchParams,
}: {
  searchParams: Promise<{ q: string }>;
}) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SearchContent searchParams={searchParams} />
    </Suspense>
  );
}

async function fetchSearch(q: string): Promise<MovieType[]> {
  const res = await fetch(
    `https://api.themoviedb.org/3/search/movie?query=${q}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.TMDB_TOKEN}`,
      },
    },
  );

  const data = await res.json();
  return data.results;
}

async function SearchContent({
  searchParams,
}: {
  searchParams: Promise<{ q: string }>;
}) {
  const q = (await searchParams).q;
  const movies = await fetchSearch(q);

  return (
    <div>
      <h2 className="p-4 mb-4 border-b text-xl font-bold">{q}: </h2>
      <div className="flex flex-wrap gap-3">
        {movies.map((movie) => {
          return <PostCard key={movie.id} movie={movie} />;
        })}
      </div>
    </div>
  );
}
