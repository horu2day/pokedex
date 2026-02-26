"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { fetchPokemon } from "@/lib/pokeapi";
import { getOfficialArtworkUrl, formatPokemonId } from "@/lib/utils";
import TypeBadge from "@/components/pokemon/TypeBadge";
import type { Pokemon } from "@/types/pokemon";

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const STAT_LABELS: Record<string, string> = {
  hp: "HP",
  attack: "ATK",
  defense: "DEF",
  "special-attack": "SP.ATK",
  "special-defense": "SP.DEF",
  speed: "SPD",
};

const STAT_MAX = 255;

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

/** Dashed placeholder shown when no Pokemon is selected in a slot. */
function EmptySlot() {
  return (
    <div className="flex flex-col items-center justify-center h-80 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-2xl">
      <svg
        className="w-16 h-16 text-gray-300 dark:text-gray-600 mb-3"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 4.5v15m7.5-7.5h-15"
        />
      </svg>
      <p className="text-gray-400 dark:text-gray-500 text-sm font-medium">
        Search for a Pokemon
      </p>
    </div>
  );
}

/** Renders the selected Pokemon's image, name, types, and basic info. */
function PokemonSlot({ pokemon }: { pokemon: Pokemon }) {
  const artworkUrl = getOfficialArtworkUrl(pokemon.id);

  return (
    <motion.div
      className="flex flex-col items-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Image
        src={artworkUrl}
        alt={pokemon.name}
        width={200}
        height={200}
        className="drop-shadow-lg"
        priority
      />

      <h2 className="mt-3 text-xl font-bold capitalize">
        {pokemon.name}
        <span className="ml-2 text-sm font-normal text-gray-400">
          {formatPokemonId(pokemon.id)}
        </span>
      </h2>

      {/* Types */}
      <div className="flex gap-2 mt-2">
        {pokemon.types.map((t) => (
          <TypeBadge key={t.type.name} typeName={t.type.name} size="sm" />
        ))}
      </div>

      {/* Basic info */}
      <div className="flex gap-6 mt-3 text-sm text-gray-500 dark:text-gray-400">
        <span>
          <span className="font-semibold text-gray-700 dark:text-gray-200">
            {(pokemon.height / 10).toFixed(1)} m
          </span>{" "}
          height
        </span>
        <span>
          <span className="font-semibold text-gray-700 dark:text-gray-200">
            {(pokemon.weight / 10).toFixed(1)} kg
          </span>{" "}
          weight
        </span>
      </div>
    </motion.div>
  );
}

/**
 * A single stat comparison row.
 * Left bar grows right-to-left; right bar grows left-to-right.
 */
function CompareStatRow({
  statName,
  value1,
  value2,
  name1,
  name2,
}: {
  statName: string;
  value1: number;
  value2: number;
  name1: string;
  name2: string;
}) {
  const label = STAT_LABELS[statName] ?? statName.toUpperCase();
  const pct1 = Math.min((value1 / STAT_MAX) * 100, 100);
  const pct2 = Math.min((value2 / STAT_MAX) * 100, 100);

  const color1 =
    value1 > value2
      ? "bg-green-500"
      : value1 < value2
        ? "bg-gray-400 dark:bg-gray-500"
        : "bg-blue-500";
  const color2 =
    value2 > value1
      ? "bg-green-500"
      : value2 < value1
        ? "bg-gray-400 dark:bg-gray-500"
        : "bg-blue-500";

  const textColor1 =
    value1 >= value2
      ? "text-gray-900 dark:text-gray-100 font-bold"
      : "text-gray-400 dark:text-gray-500";
  const textColor2 =
    value2 >= value1
      ? "text-gray-900 dark:text-gray-100 font-bold"
      : "text-gray-400 dark:text-gray-500";

  return (
    <div className="flex items-center gap-2">
      {/* Pokemon 1 value */}
      <span
        className={`w-10 text-right text-sm tabular-nums ${textColor1}`}
        aria-label={`${name1} ${label}: ${value1}`}
      >
        {value1}
      </span>

      {/* Pokemon 1 bar (grows from right to left) */}
      <div className="flex-1 h-3 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden flex justify-end">
        <motion.div
          className={`h-full rounded-full ${color1}`}
          initial={{ width: 0 }}
          animate={{ width: `${pct1}%` }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          role="progressbar"
          aria-valuenow={value1}
          aria-valuemin={0}
          aria-valuemax={STAT_MAX}
        />
      </div>

      {/* Stat label */}
      <span className="w-16 text-center text-xs font-semibold text-gray-500 dark:text-gray-400 shrink-0">
        {label}
      </span>

      {/* Pokemon 2 bar (grows from left to right) */}
      <div className="flex-1 h-3 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${color2}`}
          initial={{ width: 0 }}
          animate={{ width: `${pct2}%` }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          role="progressbar"
          aria-valuenow={value2}
          aria-valuemin={0}
          aria-valuemax={STAT_MAX}
        />
      </div>

      {/* Pokemon 2 value */}
      <span
        className={`w-10 text-left text-sm tabular-nums ${textColor2}`}
        aria-label={`${name2} ${label}: ${value2}`}
      >
        {value2}
      </span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main page component
// ---------------------------------------------------------------------------

export default function ComparePage() {
  const [pokemon1, setPokemon1] = useState<Pokemon | null>(null);
  const [pokemon2, setPokemon2] = useState<Pokemon | null>(null);
  const [search1, setSearch1] = useState("");
  const [search2, setSearch2] = useState("");
  const [error1, setError1] = useState("");
  const [error2, setError2] = useState("");
  const [loading1, setLoading1] = useState(false);
  const [loading2, setLoading2] = useState(false);

  async function handleSearch(
    slot: 1 | 2,
    query: string,
  ) {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return;

    const setLoading = slot === 1 ? setLoading1 : setLoading2;
    const setError = slot === 1 ? setError1 : setError2;
    const setPokemon = slot === 1 ? setPokemon1 : setPokemon2;

    setLoading(true);
    setError("");

    try {
      const data = await fetchPokemon(trimmed);
      setPokemon(data);
    } catch {
      setError("Pokemon not found");
      setPokemon(null);
    } finally {
      setLoading(false);
    }
  }

  // Compute totals when both Pokemon are loaded
  const total1 = pokemon1
    ? pokemon1.stats.reduce((sum, s) => sum + s.base_stat, 0)
    : 0;
  const total2 = pokemon2
    ? pokemon2.stats.reduce((sum, s) => sum + s.base_stat, 0)
    : 0;

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* ----------------------------------------------------------------- */}
      {/* Header                                                            */}
      {/* ----------------------------------------------------------------- */}
      <header className="bg-red-600 text-white py-4 px-4 shadow-lg">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <Link
            href="/"
            className="text-white/80 hover:text-white transition-colors text-sm flex items-center gap-1"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 19.5L8.25 12l7.5-7.5"
              />
            </svg>
            Back
          </Link>
          <h1 className="text-2xl md:text-3xl font-bold">Pokemon Compare</h1>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* --------------------------------------------------------------- */}
        {/* Two selection slots                                              */}
        {/* --------------------------------------------------------------- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Slot 1 */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow">
            <label className="block mb-2 text-sm font-medium text-gray-600 dark:text-gray-400">
              Pokemon 1
            </label>
            <div className="relative">
              <input
                type="text"
                value={search1}
                onChange={(e) => setSearch1(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSearch(1, search1);
                }}
                placeholder="Name or ID (e.g. pikachu, 25)"
                className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 px-4 py-2.5 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-shadow"
              />
              <button
                onClick={() => handleSearch(1, search1)}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                aria-label="Search Pokemon 1"
              >
                <svg
                  className="w-4 h-4 text-gray-500 dark:text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                  />
                </svg>
              </button>
            </div>

            {error1 && (
              <p className="mt-2 text-sm text-red-500 font-medium">{error1}</p>
            )}

            <div className="mt-4">
              {loading1 ? (
                <div className="flex items-center justify-center h-80">
                  <div className="w-10 h-10 border-4 border-red-500 border-t-transparent rounded-full animate-spin" />
                </div>
              ) : pokemon1 ? (
                <PokemonSlot pokemon={pokemon1} />
              ) : (
                <EmptySlot />
              )}
            </div>
          </div>

          {/* Slot 2 */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow">
            <label className="block mb-2 text-sm font-medium text-gray-600 dark:text-gray-400">
              Pokemon 2
            </label>
            <div className="relative">
              <input
                type="text"
                value={search2}
                onChange={(e) => setSearch2(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSearch(2, search2);
                }}
                placeholder="Name or ID (e.g. charizard, 6)"
                className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 px-4 py-2.5 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-shadow"
              />
              <button
                onClick={() => handleSearch(2, search2)}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                aria-label="Search Pokemon 2"
              >
                <svg
                  className="w-4 h-4 text-gray-500 dark:text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                  />
                </svg>
              </button>
            </div>

            {error2 && (
              <p className="mt-2 text-sm text-red-500 font-medium">{error2}</p>
            )}

            <div className="mt-4">
              {loading2 ? (
                <div className="flex items-center justify-center h-80">
                  <div className="w-10 h-10 border-4 border-red-500 border-t-transparent rounded-full animate-spin" />
                </div>
              ) : pokemon2 ? (
                <PokemonSlot pokemon={pokemon2} />
              ) : (
                <EmptySlot />
              )}
            </div>
          </div>
        </div>

        {/* --------------------------------------------------------------- */}
        {/* Stat comparison (only visible when both Pokemon are selected)    */}
        {/* --------------------------------------------------------------- */}
        {pokemon1 && pokemon2 && (
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-lg font-bold text-center mb-6">
              Stat Comparison
            </h3>

            {/* Column headers */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-10 text-right text-xs font-semibold text-red-500 capitalize truncate">
                {pokemon1.name}
              </span>
              <div className="flex-1" />
              <span className="w-16 text-center text-xs font-semibold text-gray-400">
                STAT
              </span>
              <div className="flex-1" />
              <span className="w-10 text-left text-xs font-semibold text-blue-500 capitalize truncate">
                {pokemon2.name}
              </span>
            </div>

            {/* Stat rows */}
            <div className="space-y-3">
              {pokemon1.stats.map((stat, index) => (
                <CompareStatRow
                  key={stat.stat.name}
                  statName={stat.stat.name}
                  value1={stat.base_stat}
                  value2={pokemon2.stats[index].base_stat}
                  name1={pokemon1.name}
                  name2={pokemon2.name}
                />
              ))}
            </div>

            {/* Divider */}
            <div className="border-t border-gray-200 dark:border-gray-700 my-4" />

            {/* Total stats */}
            <div className="flex items-center gap-2">
              <span
                className={`w-10 text-right text-sm tabular-nums font-bold ${
                  total1 >= total2
                    ? "text-gray-900 dark:text-gray-100"
                    : "text-gray-400 dark:text-gray-500"
                }`}
              >
                {total1}
              </span>
              <div className="flex-1 h-4 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden flex justify-end">
                <motion.div
                  className={`h-full rounded-full ${
                    total1 > total2
                      ? "bg-green-500"
                      : total1 < total2
                        ? "bg-gray-400 dark:bg-gray-500"
                        : "bg-blue-500"
                  }`}
                  initial={{ width: 0 }}
                  animate={{
                    width: `${Math.min((total1 / (STAT_MAX * 6)) * 100, 100)}%`,
                  }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                />
              </div>
              <span className="w-16 text-center text-xs font-bold text-gray-600 dark:text-gray-300 shrink-0">
                TOTAL
              </span>
              <div className="flex-1 h-4 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                <motion.div
                  className={`h-full rounded-full ${
                    total2 > total1
                      ? "bg-green-500"
                      : total2 < total1
                        ? "bg-gray-400 dark:bg-gray-500"
                        : "bg-blue-500"
                  }`}
                  initial={{ width: 0 }}
                  animate={{
                    width: `${Math.min((total2 / (STAT_MAX * 6)) * 100, 100)}%`,
                  }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                />
              </div>
              <span
                className={`w-10 text-left text-sm tabular-nums font-bold ${
                  total2 >= total1
                    ? "text-gray-900 dark:text-gray-100"
                    : "text-gray-400 dark:text-gray-500"
                }`}
              >
                {total2}
              </span>
            </div>
          </motion.div>
        )}

        {/* --------------------------------------------------------------- */}
        {/* Type effectiveness (simplified: show each Pokemon's types)      */}
        {/* --------------------------------------------------------------- */}
        {pokemon1 && pokemon2 && (
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
          >
            <h3 className="text-lg font-bold text-center mb-6">
              Type Overview
            </h3>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 capitalize mb-2">
                  {pokemon1.name}
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {pokemon1.types.map((t) => (
                    <TypeBadge
                      key={t.type.name}
                      typeName={t.type.name}
                      size="md"
                    />
                  ))}
                </div>
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 capitalize mb-2">
                  {pokemon2.name}
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {pokemon2.types.map((t) => (
                    <TypeBadge
                      key={t.type.name}
                      typeName={t.type.name}
                      size="md"
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </main>
  );
}
