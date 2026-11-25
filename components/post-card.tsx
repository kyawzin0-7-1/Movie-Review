import { MovieType } from "@/types/globals";

const poster = "http://image.tmdb.org/t/p/w185";

export default function PostCard({ movie }: { movie: MovieType }) {
  return (
    <div className="w-46 border rounded-xl">
      <img src={poster + movie.poster_path} className="rounded-t-xl h-69" />
      <div className="p-2">
        <b>{movie.title}</b>
        <div>{movie.release_date.split("-")[0]}</div>
      </div>
    </div>
  );
}
