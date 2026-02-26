import type { Metadata } from "next";
import { fetchPokemon, fetchPokemonSpecies } from "@/lib/pokeapi";
import { cleanFlavorText } from "@/lib/utils";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const numId = parseInt(id, 10);

  try {
    const [pokemon, species] = await Promise.all([
      fetchPokemon(numId),
      fetchPokemonSpecies(numId),
    ]);

    const name = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);
    const types = pokemon.types.map((t) => t.type.name).join(", ");

    // Get description - Korean first, then English
    const flavorEntry =
      species.flavor_text_entries.find((e) => e.language.name === "ko") ||
      species.flavor_text_entries.find((e) => e.language.name === "en");
    const description = flavorEntry
      ? cleanFlavorText(flavorEntry.flavor_text)
      : `${name} Pokemon`;

    const artworkUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${numId}.png`;

    return {
      title: `${name} #${String(numId).padStart(3, "0")} | Pokedex`,
      description: `${name} - ${types} type Pokemon. ${description}`,
      openGraph: {
        title: `${name} | Pokedex`,
        description: description,
        images: [{ url: artworkUrl, width: 475, height: 475, alt: name }],
      },
      twitter: {
        card: "summary",
        title: `${name} | Pokedex`,
        description: description,
        images: [artworkUrl],
      },
    };
  } catch {
    return {
      title: "Pokemon | Pokedex",
      description: "Pokemon details",
    };
  }
}

export default function PokemonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
