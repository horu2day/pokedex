"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchEvolutionChain } from "@/lib/pokeapi";
import { flattenEvolutionChain } from "@/lib/utils";
import type { FlatEvolutionStep } from "@/types/pokemon";

export function useEvolutionChain(chainId: number) {
  return useQuery({
    queryKey: ["pokemon", "evolution", chainId],
    queryFn: () => fetchEvolutionChain(chainId),
    enabled: chainId > 0,
    staleTime: Infinity,
    select: (data): FlatEvolutionStep[] =>
      flattenEvolutionChain(data.chain),
  });
}
