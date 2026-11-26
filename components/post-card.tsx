import { MovieType } from "@/types/globals";
import Link from "next/link";

const poster = "http://image.tmdb.org/t/p/w185";

export default function PostCard({ movie }: { movie: MovieType }) {
  return (
    <div className="w-46 border rounded-xl hover:scale-105 transition-all">
      <Link href={`/detail/${movie.id}`}>
        <img src={poster + movie.poster_path} className="rounded-t-xl h-69 " />
      </Link>
      <div className="p-2">
        <Link href={`/detail/${movie.id}`}>
          <b>{movie.title}</b>
        </Link>
        <div>{movie.release_date.split("-")[0]}</div>
      </div>
    </div>
  );
}
