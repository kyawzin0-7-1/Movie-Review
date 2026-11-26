import { MovieType, PersonType } from "@/types/global";
import Link from "next/link";
import { Suspense } from "react";

const backdrop = "https://image.tmdb.org/t/p/w1280";
const poster = "https://image.tmdb.org/t/p/w500";
const profile = "https://image.tmdb.org/t/p/w185";

export default async function Detail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <DetailContent params={params} />
    </Suspense>
  );
}

async function fetchMovie(id: string): Promise<MovieType> {
  "use cache";
  const res = await fetch(`https://api.themoviedb.org/3/movie/${id}`, {
    headers: {
      Authorization: `Bearer ${process.env.TMDB_TOKEN}`,
    },
  });
  return await res.json();
}

async function fetchCasts(id: string): Promise<PersonType[]> {
  "use cache";
  const res = await fetch(`https://api.themoviedb.org/3/movie/${id}/credits`, {
    headers: {
      Authorization: `Bearer ${process.env.TMDB_TOKEN}`,
    },
  });
  return (await res.json()).cast;
}

async function DetailContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const movie = await fetchMovie(id);
  const casts = await fetchCasts(id);

  return (
    <div>
      <div className="relative w-full rounded-xl overflow-hidden mb-10 text-white">
        {movie.backdrop_path && (
          <img
            src={backdrop + movie.backdrop_path}
            alt={movie.title}
            className="absolute inset-0 w-full h-full object-cover object-right"
          />
        )}

        <div className="absolute inset-0 bg-linear-to-r from-slate-950 via-slate-950/85 to-slate-950/30" />

        <div className="relative z-10 flex flex-col md:flex-row gap-8 p-8 items-center md:items-start">
          {movie.poster_path && (
            <img
              src={poster + movie.poster_path}
              alt={movie.title}
              className="w-56 rounded-lg shadow-2xl shrink-0"
            />
          )}

          <div className="flex flex-col gap-4 max-w-2xl">
            <h2 className="text-3xl font-bold">
              {movie.title}{" "}
              <span className="font-normal text-gray-300">
                ({movie.release_date?.split("-")[0]})
              </span>
            </h2>

            <div>
              <h3 className="text-lg font-semibold mb-1">Overview</h3>
              <p className="text-gray-200 leading-relaxed">{movie.overview}</p>
            </div>
          </div>
        </div>
      </div>

      <h3 className="pb-4 border-b text-xl font-bold mb-4">Cast</h3>
      <div className="flex gap-4 flex-wrap">
        {casts.map((cast, index) => (
          <div key={`${cast.id}-${index}`} className="w-46 mb-4">
            {cast.profile_path ? (
              <Link href={`/person/${cast.id}`}>
                <img
                  src={profile + cast.profile_path}
                  alt={cast.name}
                  className="rounded-md mb-2"
                />
              </Link>
            ) : (
              <div className="h-69 bg-gray-200 rounded-md mb-2" />
            )}
            <Link href={`/person/${cast.id}`}>
              <b>{cast.name}</b>
            </Link>
            <div className="text-gray-600 text-sm">{cast.character}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
