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

async function GenreContent({
  params,
}: {
  params: Promise<{ id: string; name: string }>;
}) {
  const { id, name } = await params;
  return (
    <div>
      <h2 className="p-4 border-b mb-4 text-xl font-bold">{name}</h2>
    </div>
  );
}
