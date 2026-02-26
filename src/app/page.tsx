"use client";

import { useState, useEffect } from "react";
import PokemonGrid from "@/components/pokemon/PokemonGrid";
import SearchBar from "@/components/search/SearchBar";
import TypeFilter from "@/components/search/TypeFilter";
import ThemeToggle from "@/components/ui/ThemeToggle";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);

  // Debounce search query by 300ms
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  return (
    <main className="min-h-screen">
      <header className="bg-red-600 text-white py-4 px-3 md:py-6 md:px-4 shadow-lg">
        <div className="max-w-7xl mx-auto relative">
          <div className="absolute top-0 right-0">
            <ThemeToggle />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold">Pokédex</h1>
          <p className="text-red-100 mt-1">모든 세대의 포켓몬을 탐색하세요</p>
          <div className="mt-4">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
          </div>
        </div>
      </header>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <TypeFilter selectedTypes={selectedTypes} onChange={setSelectedTypes} />
        <div className="mt-6" />
        <PokemonGrid
          searchQuery={debouncedQuery}
          selectedTypes={selectedTypes}
        />
      </div>
    </main>
  );
}
