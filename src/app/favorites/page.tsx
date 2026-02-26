"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useFavorites } from "@/hooks/useFavorites";
import { fetchPokemon } from "@/lib/pokeapi";
import PokemonCard from "@/components/pokemon/PokemonCard";
import PokeballSpinner from "@/components/ui/PokeballSpinner";

interface FavoritePokemon {
  id: number;
  name: string;
  types: string[];
}

export default function FavoritesPage() {
  const { favorites } = useFavorites();
  const [pokemonList, setPokemonList] = useState<FavoritePokemon[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (favorites.length === 0) {
      setPokemonList([]);
      setIsLoading(false);
      return;
    }

    let cancelled = false;

    async function loadFavorites() {
      setIsLoading(true);
      try {
        const results = await Promise.all(
          favorites.map(async (id) => {
            const pokemon = await fetchPokemon(id);
            return {
              id: pokemon.id,
              name: pokemon.name,
              types: pokemon.types.map((t) => t.type.name),
            };
          })
        );
        if (!cancelled) {
          setPokemonList(results);
        }
      } catch (err) {
        console.error("Failed to load favorite Pokemon:", err);
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    loadFavorites();

    return () => {
      cancelled = true;
    };
  }, [favorites]);

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="bg-red-600 text-white py-4 px-3 md:py-6 md:px-4 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-sm font-medium text-red-100 hover:text-white hover:underline"
            >
              &larr; Back to Pokedex
            </Link>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold mt-2">My Favorites</h1>
          <p className="text-red-100 mt-1">
            {favorites.length > 0
              ? `${favorites.length}마리의 즐겨찾기 포켓몬`
              : "즐겨찾기한 포켓몬이 여기에 표시됩니다"}
          </p>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <PokeballSpinner size={60} />
          </div>
        ) : pokemonList.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <p className="text-gray-500 dark:text-gray-400 text-lg text-center">
              No favorites yet. Start exploring and add some Pokemon!
            </p>
            <Link
              href="/"
              className="px-6 py-3 bg-red-600 text-white font-semibold rounded-full hover:bg-red-700 transition-colors shadow-md hover:shadow-lg"
            >
              Explore Pokemon
            </Link>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            {pokemonList.map((pokemon, index) => (
              <motion.div
                key={pokemon.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.02 }}
              >
                <PokemonCard
                  id={pokemon.id}
                  name={pokemon.name}
                  types={pokemon.types}
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </main>
  );
}
