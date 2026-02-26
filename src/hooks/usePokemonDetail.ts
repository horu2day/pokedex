"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchPokemonDetail } from "@/lib/pokeapi";

export function usePokemonDetail(id: number) {
  return useQuery({
    queryKey: ["pokemon", "detail", id],
    queryFn: () => fetchPokemonDetail(id),
    enabled: id > 0,
    staleTime: Infinity,
  });
}
