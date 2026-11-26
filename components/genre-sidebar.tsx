"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import { GenreType } from "@/types/globals";

export default function GenreSidebar({ genres }: { genres: GenreType[] }) {
  const pathname = usePathname();
  const decodedPath = decodeURIComponent(pathname);

  return (
    <aside className="flex flex-col border-r p-4 gap-2 min-w-50">
      <Button asChild variant={pathname === "/" ? "default" : "outline"}>
        <Link href={"/"} className="flex items-center gap-1 justify-start">
          All Movies
        </Link>
      </Button>

      {genres.map((genre) => {
        const href = `/genre/${genre.name}/${genre.id}`;
        const isActive = decodedPath === href;

        return (
          <Button
            asChild
            variant={isActive ? "default" : "outline"}
            key={genre.id}
          >
            <Link href={href} className="flex items-center gap-1 justify-start">
              <Play />
              {genre.name}
            </Link>
          </Button>
        );
      })}
    </aside>
  );
}
