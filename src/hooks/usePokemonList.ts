"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchPokemonList } from "@/lib/pokeapi";

const PAGE_SIZE = 20;

export function usePokemonList() {
  return useInfiniteQuery({
    queryKey: ["pokemon", "list"],
    queryFn: ({ pageParam = 0 }) => fetchPokemonList(PAGE_SIZE, pageParam),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => {
      if (!lastPage.next) return undefined;
      // Extract offset from next URL
      const url = new URL(lastPage.next);
      return Number(url.searchParams.get("offset"));
    },
    staleTime: Infinity,
  });
}
