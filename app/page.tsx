import PostCard from "@/components/post-card";
import { MovieType } from "@/types/globals";

async function fetchPopular(): Promise<MovieType[]> {
  "use cache";
  const res = await fetch(`https://api.themoviedb.org/3/movie/popular`, {
    headers: {
      Authorization: `Bearer ${process.env.TMDB_TOKEN}`,
    },
  });

  const data = await res.json();
  return data.results;
}

async function fetchUpcoming(): Promise<MovieType[]> {
  "use cache";
  const res = await fetch(`https://api.themoviedb.org/3/movie/upcoming`, {
    headers: {
      Authorization: `Bearer ${process.env.TMDB_TOKEN}`,
    },
  });
  const data = await res.json();
  return data.results;
}

export default async function Home() {
  const popular = await fetchPopular();
  const upcoming = await fetchUpcoming();

  return (
    <div>
      <h2 className="p-4 border-b mb-4 font-bold text-xl">Popular</h2>
      <div className="flex gap-3 flex-wrap">
        {popular.map((movie) => {
          return <PostCard key={movie.id} movie={movie} />;
        })}
      </div>

      <h2 className="p-4 border-b mb-4 mt-8 font-bold text-xl">Upcoming</h2>
      <div className="flex gap-3 flex-wrap">
        {upcoming.map((movie) => {
          return <PostCard key={movie.id} movie={movie} />;
        })}
      </div>
    </div>
  );
}
