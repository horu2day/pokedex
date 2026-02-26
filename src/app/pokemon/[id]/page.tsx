"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

import { usePokemonDetail } from "@/hooks/usePokemonDetail";
import TypeBadge from "@/components/pokemon/TypeBadge";
import StatBar from "@/components/pokemon/StatBar";
import EvolutionChain from "@/components/pokemon/EvolutionChain";
import PokeballSpinner from "@/components/ui/PokeballSpinner";
import {
  getOfficialArtworkUrl,
  formatPokemonId,
  cleanFlavorText,
} from "@/lib/utils";
import { TYPE_COLORS } from "@/constants/typeColors";
import FavoriteButton from "@/components/ui/FavoriteButton";

export default function PokemonDetailPage() {
  const params = useParams();
  const id = Number(params.id);

  const { data, isLoading, isError, error } = usePokemonDetail(id);

  // ---------------------------------------------------------------------------
  // Loading state
  // ---------------------------------------------------------------------------
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <PokeballSpinner size={80} />
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Error state
  // ---------------------------------------------------------------------------
  if (isError || !data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <p className="text-xl font-semibold text-red-500">
          {error instanceof Error ? error.message : "Failed to load Pokemon"}
        </p>
        <Link
          href="/"
          className="text-blue-500 hover:underline font-medium"
        >
          &larr; Back to Pokedex
        </Link>
      </div>
    );
  }

  const { pokemon, species } = data;

  // ---------------------------------------------------------------------------
  // Derived data
  // ---------------------------------------------------------------------------
  const primaryType = pokemon.types[0]?.type.name ?? "normal";
  const primaryColor = TYPE_COLORS[primaryType] ?? "#888888";

  // Genus (category) - prefer Korean, fallback English
  const genus =
    species.genera.find((g) => g.language.name === "ko")?.genus ??
    species.genera.find((g) => g.language.name === "en")?.genus ??
    "";

  // Flavor text description - prefer Korean, fallback English
  const rawFlavorText =
    species.flavor_text_entries.find((e) => e.language.name === "ko")
      ?.flavor_text ??
    species.flavor_text_entries.find((e) => e.language.name === "en")
      ?.flavor_text ??
    "";
  const flavorText = cleanFlavorText(rawFlavorText);

  // Stats total
  const statsTotal = pokemon.stats.reduce(
    (sum, s) => sum + s.base_stat,
    0
  );

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------
  return (
    <main className="min-h-screen pb-12">
      {/* ================================================================= */}
      {/* Header Section                                                    */}
      {/* ================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0 }}
        className="relative pt-4 pb-10"
        style={{ backgroundColor: `${primaryColor}33` }}
      >
        {/* Navigation bar */}
        <div className="max-w-3xl mx-auto px-4 flex items-center justify-between">
          <Link
            href="/"
            className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:underline"
          >
            &larr; Back
          </Link>

          <div className="flex items-center gap-3">
            {id > 1 && (
              <Link
                href={`/pokemon/${id - 1}`}
                className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:underline"
              >
                &larr; Prev
              </Link>
            )}
            <Link
              href={`/pokemon/${id + 1}`}
              className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:underline"
            >
              Next &rarr;
            </Link>
          </div>
        </div>

        {/* Pokemon image + identity */}
        <div className="flex flex-col items-center mt-6 gap-3">
          <Image
            src={getOfficialArtworkUrl(pokemon.id)}
            alt={pokemon.name}
            width={280}
            height={280}
            priority
            className="drop-shadow-lg"
          />

          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-bold capitalize text-gray-900 dark:text-white">
              {pokemon.name}
            </h1>
            <FavoriteButton pokemonId={pokemon.id} size="lg" />
          </div>

          <span className="text-lg font-semibold text-gray-500 dark:text-gray-400">
            {formatPokemonId(pokemon.id)}
          </span>

          <div className="flex items-center gap-2 mt-1">
            {pokemon.types.map((t) => (
              <TypeBadge key={t.slot} typeName={t.type.name} size="md" />
            ))}
          </div>
        </div>
      </motion.section>

      {/* ================================================================= */}
      {/* Content Sections                                                  */}
      {/* ================================================================= */}
      <div className="max-w-3xl mx-auto px-4 mt-8 flex flex-col gap-6">
        {/* --------------------------------------------------------------- */}
        {/* About Section                                                   */}
        {/* --------------------------------------------------------------- */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow"
        >
          <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
            About
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-4">
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                Height
              </p>
              <p className="text-base font-semibold text-gray-900 dark:text-white">
                {(pokemon.height / 10).toFixed(1)} m
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                Weight
              </p>
              <p className="text-base font-semibold text-gray-900 dark:text-white">
                {(pokemon.weight / 10).toFixed(1)} kg
              </p>
            </div>
            {genus && (
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                  Category
                </p>
                <p className="text-base font-semibold text-gray-900 dark:text-white">
                  {genus}
                </p>
              </div>
            )}
          </div>

          {flavorText && (
            <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
              {flavorText}
            </p>
          )}
        </motion.section>

        {/* --------------------------------------------------------------- */}
        {/* Stats Section                                                   */}
        {/* --------------------------------------------------------------- */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow"
        >
          <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
            Base Stats
          </h2>

          <div className="flex flex-col gap-3">
            {pokemon.stats.map((s) => (
              <StatBar
                key={s.stat.name}
                statName={s.stat.name}
                value={s.base_stat}
              />
            ))}
          </div>

          <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <span className="w-16 text-right text-sm font-medium text-gray-600 dark:text-gray-400">
              TOTAL
            </span>
            <span className="w-10 text-right text-sm font-bold tabular-nums">
              {statsTotal}
            </span>
          </div>
        </motion.section>

        {/* --------------------------------------------------------------- */}
        {/* Abilities Section                                               */}
        {/* --------------------------------------------------------------- */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow"
        >
          <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
            Abilities
          </h2>

          <ul className="flex flex-col gap-2">
            {pokemon.abilities.map((a) => (
              <li
                key={a.slot}
                className="flex items-center gap-2 text-gray-900 dark:text-white"
              >
                <span className="font-medium capitalize">
                  {a.ability.name.replace(/-/g, " ")}
                </span>
                {a.is_hidden && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400">
                    Hidden
                  </span>
                )}
              </li>
            ))}
          </ul>
        </motion.section>

        {/* --------------------------------------------------------------- */}
        {/* Evolution Section                                               */}
        {/* --------------------------------------------------------------- */}
        {species.evolution_chain && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow"
          >
            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
              Evolution
            </h2>
            <EvolutionChain evolutionChainUrl={species.evolution_chain.url} />
          </motion.section>
        )}
      </div>
    </main>
  );
}
