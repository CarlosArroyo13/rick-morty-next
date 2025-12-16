"use client";

import { useState } from "react";

export default function CharacterTable({ character }) {
  const [showExtra, setShowExtra] = useState(false);

  return (
    <div className="mt-6">
      <table className="w-full border border-gray-300">
        <tbody>
          <tr>
            <td className="border p-2 font-semibold">Status</td>
            <td className="border p-2">{character.status}</td>
          </tr>
          <tr>
            <td className="border p-2 font-semibold">Species</td>
            <td className="border p-2">{character.species}</td>
          </tr>
          <tr>
            <td className="border p-2 font-semibold">Gender</td>
            <td className="border p-2">{character.gender}</td>
          </tr>

          {/* {showExtra && (
            <>
              <tr>
                <td className="border p-2 font-semibold">Origin</td>
                <td className="border p-2">{character.origin.name}</td>
              </tr>
              <tr>
                <td className="border p-2 font-semibold">Location</td>
                <td className="border p-2">{character.location.name}</td>
              </tr>
            </>
          )} */}

          {/*Funcionalidad con operador ternario, mas explicito*/}
          {showExtra ? (
            <>
              <tr>
                <td className="border p-2 font-semibold">Origin</td>
                <td className="border p-2">{character.origin.name}</td>
              </tr>
              <tr>
                <td className="border p-2 font-semibold">Location</td>
                <td className="border p-2">{character.location.name}</td>
              </tr>
            </>
          ) : null}
        </tbody>
      </table>

      <button
        onClick={() => setShowExtra(!showExtra)}
        className="mt-4 w-full bg-black text-white py-2 rounded hover:bg-gray-800 transition"
      >
        {showExtra ? "Ocultar info extra" : "Mostrar info extra"}
      </button>
    </div>
  );
}
