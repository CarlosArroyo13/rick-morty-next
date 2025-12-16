// export const dynamic = "force-dynamic";

import Image from "next/image";
import Link from "next/link";
import CharacterTable from "@/components/CharacterTable";

async function getCharacter(id) {
  const res = await fetch(
    `https://rickandmortyapi.com/api/character/${id}`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Error al cargar personaje");
  }

  return res.json();
}

export default async function CharacterDetail({ params }) {
  const {id} = await params
  const character = await getCharacter(id);

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
      <Image
        src={character.image}
        alt={character.name}
        width={300}
        height={300}
        className="rounded mx-auto"
      />

      <h1 className="text-2xl font-bold text-center mt-4">
        {character.name}
      </h1>

      <CharacterTable character={character} />

      <Link
        href="/"
        className="block text-center mt-4 text-blue-600 underline"
      >
        ← Volver al inicio
      </Link>
    </div>
  );
}
