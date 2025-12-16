import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

async function getCharacters() {
  const res = await fetch("https://rickandmortyapi.com/api/character")

  if(!res.ok) {
    throw new Error("Erro al cargar personajes");

  }
  return res.json()
}

export default async function Home() {
  const data = await getCharacters()

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
      {data.results.map((character) => (
        <Link
          key={character.id}
          href={`/character/${character.id}`}
          className="bg-white rounded shadow hover:scale-105 transition p-4"
        >
          <Image
            src={character.image}
            alt={character.name}
            width={300}
            height={300}
            className="rounded"
          />
          <h2 className="mt-2 font-bold">{character.name}</h2>
          <p className="text-sm">{character.species}</p>
          <p className="text-sm">{character.gender}</p>
        </Link>
      ))}
    </div>
  );
}
