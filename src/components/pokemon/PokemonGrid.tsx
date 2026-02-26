"use client";

import { useState, useMemo } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { fetchPokemonList, fetchPokemon } from "@/lib/pokeapi";
import { extractIdFromUrl } from "@/lib/utils";
import PokemonCard from "./PokemonCard";
import PokeballSpinner from "@/components/ui/PokeballSpinner";
import Skeleton from "@/components/ui/Skeleton";

interface PokemonGridItem {
  id: number;
  name: string;
  types: string[];
}

interface PokemonGridProps {
  searchQuery?: string;
  selectedTypes?: string[];
}

const PAGE_SIZE = 20;

export default function PokemonGrid({
  searchQuery = "",
  selectedTypes = [],
}: PokemonGridProps) {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    error,
  } = useInfiniteQuery({
    queryKey: ["pokemon", "grid"],
    queryFn: async ({ pageParam = 0 }) => {
      // 1. Fetch the paginated list
      const listResponse = await fetchPokemonList(PAGE_SIZE, pageParam);

      // 2. Fetch details for each Pokemon in parallel to get types
      const detailedPokemon = await Promise.all(
        listResponse.results.map(async (item) => {
          const id = extractIdFromUrl(item.url);
          const pokemon = await fetchPokemon(id);
          return {
            id: pokemon.id,
            name: pokemon.name,
            types: pokemon.types.map((t) => t.type.name),
          } as PokemonGridItem;
        })
      );

      return {
        pokemon: detailedPokemon,
        nextOffset: listResponse.next
          ? Number(new URL(listResponse.next).searchParams.get("offset"))
          : undefined,
      };
    },
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextOffset,
    staleTime: Infinity,
  });

  // Flatten all pages into a single array
  const allPokemon = useMemo(() => {
    if (!data) return [];
    return data.pages.flatMap((page) => page.pokemon);
  }, [data]);

  // Apply filters
  const filteredPokemon = useMemo(() => {
    let result = allPokemon;

    // Filter by search query (match name or ID)
    if (searchQuery.trim()) {
      const query = searchQuery.trim().toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          String(p.id) === query
      );
    }

    // Filter by selected types (pokemon must have at least one matching type)
    if (selectedTypes.length > 0) {
      const typesLower = selectedTypes.map((t) => t.toLowerCase());
      result = result.filter((p) =>
        p.types.some((type) => typesLower.includes(type.toLowerCase()))
      );
    }

    return result;
  }, [allPokemon, searchQuery, selectedTypes]);

  // --- Render ---

  // Initial loading state
  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <PokeballSpinner size={60} />
      </div>
    );
  }

  // Error state
  if (isError) {
    return (
      <div className="text-center py-20">
        <p className="text-red-500 text-lg">
          Failed to load Pokemon: {error?.message ?? "Unknown error"}
        </p>
      </div>
    );
  }

  // Empty filtered results
  if (filteredPokemon.length === 0 && allPokemon.length > 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 dark:text-gray-400 text-lg">
          No Pokemon found matching your criteria.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Pokemon grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
      >
        {filteredPokemon.map((pokemon, index) => (
          <motion.div
            key={pokemon.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: (index % 20) * 0.02 }}
          >
            <PokemonCard
              id={pokemon.id}
              name={pokemon.name}
              types={pokemon.types}
            />
          </motion.div>
        ))}

        {/* Skeleton placeholders while loading next page */}
        {isFetchingNextPage &&
          Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={`skeleton-${i}`} variant="card" />
          ))}
      </motion.div>

      {/* Load More button */}
      {hasNextPage && !isFetchingNextPage && (
        <div className="flex justify-center mt-8">
          <button
            onClick={() => fetchNextPage()}
            className="px-6 py-3 bg-red-600 text-white font-semibold rounded-full hover:bg-red-700 transition-colors shadow-md hover:shadow-lg"
          >
            Load More
          </button>
        </div>
      )}

      {/* Loading indicator for next page */}
      {isFetchingNextPage && (
        <div className="flex justify-center mt-8">
          <PokeballSpinner size={40} />
        </div>
      )}
    </div>
  );
}
