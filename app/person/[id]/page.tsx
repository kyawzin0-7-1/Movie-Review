import { Suspense } from "react";
import Link from "next/link";

type PersonDetailType = {
  id: number;
  name: string;
  biography: string;
  birthday: string | null;
  place_of_birth: string | null;
  profile_path: string | null;
  known_for_department: string;
};

type MovieCreditType = {
  id: number;
  title: string;
  poster_path: string | null;
  popularity: number;
};

async function fetchPerson(id: string): Promise<PersonDetailType> {
  const res = await fetch(`https://api.themoviedb.org/3/person/${id}`, {
    headers: {
      Authorization: `Bearer ${process.env.TMDB_TOKEN}`,
    },
  });
  return res.json();
}

async function fetchKnownFor(id: string): Promise<MovieCreditType[]> {
  const res = await fetch(
    `https://api.themoviedb.org/3/person/${id}/movie_credits`,
    {
      headers: {
        Authorization: `Bearer ${process.env.TMDB_TOKEN}`,
      },
    },
  );
  const data = await res.json();
  const cast: MovieCreditType[] = data.cast ?? [];

  return cast
    .filter((movie) => movie.poster_path)
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 10);
}

export default function PersonDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div className="p-6">Loading...</div>}>
      <PersonContent params={params} />
    </Suspense>
  );
}

async function PersonContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [person, knownFor] = await Promise.all([
    fetchPerson(id),
    fetchKnownFor(id),
  ]);

  return (
    <div className="flex flex-col md:flex-row gap-8 p-4 max-w-6xl">
      {/* ဘယ်ဘက်ခြမ်း: Profile ပုံ */}
      <div className="w-full md:w-72 shrink-0">
        {person.profile_path ? (
          <img
            src={`https://image.tmdb.org/t/p/w500${person.profile_path}`}
            alt={person.name}
            className="w-full rounded-xl object-cover shadow-md"
          />
        ) : (
          <div className="w-full aspect-[2/3] rounded-xl bg-gray-200 flex items-center justify-center text-gray-500">
            No Image
          </div>
        )}
      </div>

      {/* ညာဘက်ခြမ်း: Name, Biography, Known For */}
      <div className="flex-1 min-w-0">
        <h1 className="text-3xl font-bold mb-2">{person.name}</h1>
        <p className="text-sm text-gray-500 mb-6">
          {person.known_for_department}
          {person.birthday && ` • Born: ${person.birthday}`}
          {person.place_of_birth && ` (${person.place_of_birth})`}
        </p>

        <section className="mb-8">
          <h2 className="text-lg font-bold mb-2">Biography</h2>
          <p className="text-sm leading-relaxed whitespace-pre-line">
            {person.biography || "No biography available."}
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold mb-3">Known For</h2>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {knownFor.map((movie, index) => (
              <Link
                key={`${movie.id}-${index}`}
                href={`/detail/${movie.id}`}
                className="w-32 shrink-0 group"
              >
                <img
                  src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                  alt={movie.title}
                  className="w-32 h-48 rounded-lg object-cover shadow-sm group-hover:scale-105 transition-transform"
                />
                <p className="text-xs text-center mt-2 font-medium line-clamp-2">
                  {movie.title}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
