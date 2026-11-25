import PostCard from "@/components/post-card";
import { MovieType } from "@/types/globals";
import { Suspense } from "react";

export default function Genre({
  params,
}: {
  params: Promise<{ id: string; name: string }>;
}) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <GenreContent params={params} />
    </Suspense>
  );
}

async function fetchGenre(id: string): Promise<MovieType[]> {
  "use cache";
  const res = await fetch(
    `https://api.themoviedb.org/3/discover/movie?with_genres=${id}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.TMDB_TOKEN}`,
      },
    },
  );

  const data = await res.json();
  return data.results;
}

async function GenreContent({
  params,
}: {
  params: Promise<{ id: string; name: string }>;
}) {
  const { id, name } = await params;
  const movies = await fetchGenre(id);

  return (
    <div>
      <h2 className="p-4 border-b mb-4 text-xl font-bold">{name}</h2>
      <div className="flex gap-3 flex-wrap">
        {movies.map((movie) => {
          return <PostCard key={movie.id} movie={movie} />;
        })}
      </div>
    </div>
  );
}
