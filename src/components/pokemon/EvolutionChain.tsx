"use client";

import Link from "next/link";
import Image from "next/image";

import { useEvolutionChain } from "@/hooks/useEvolutionChain";
import { extractIdFromUrl, formatPokemonId } from "@/lib/utils";
import type { FlatEvolutionStep } from "@/types/pokemon";

// =============================================================================
// Props
// =============================================================================

interface EvolutionChainProps {
  evolutionChainUrl: string; // The URL from species.evolution_chain.url
}

// =============================================================================
// Helpers
// =============================================================================

/**
 * Formats the evolution trigger into a human-readable condition string.
 *
 * - "level-up" with a level  -> "Lv. {level}"
 * - "level-up" without level -> "Level Up"
 * - "use-item"               -> item name (capitalized, hyphens replaced)
 * - "trade"                  -> "Trade"
 * - anything else            -> capitalize the trigger name
 */
function formatTrigger(step: FlatEvolutionStep): string | null {
  if (!step.trigger) return null;

  switch (step.trigger) {
    case "level-up":
      return step.level ? `Lv. ${step.level}` : "Level Up";
    case "use-item":
      return step.item
        ? step.item
            .split("-")
            .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
            .join(" ")
        : "Use Item";
    case "trade":
      return "Trade";
    default:
      return step.trigger
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");
  }
}

// =============================================================================
// Component
// =============================================================================

export default function EvolutionChain({
  evolutionChainUrl,
}: EvolutionChainProps) {
  const chainId = extractIdFromUrl(evolutionChainUrl);
  const { data: steps, isLoading } = useEvolutionChain(chainId);

  // ---------------------------------------------------------------------------
  // Loading state
  // ---------------------------------------------------------------------------
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-blue-500" />
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // No evolution / single-stage Pokemon
  // ---------------------------------------------------------------------------
  if (!steps || steps.length <= 1) {
    return (
      <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">
        This Pokemon does not evolve.
      </p>
    );
  }

  // ---------------------------------------------------------------------------
  // Render evolution steps
  // ---------------------------------------------------------------------------
  return (
    <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-2">
      {steps.map((step, index) => {
        const condition = formatTrigger(step);

        return (
          <div
            key={step.id}
            className="flex flex-col sm:flex-row items-center gap-2"
          >
            {/* Arrow + condition (shown before every step except the first) */}
            {index > 0 && (
              <div className="flex flex-col items-center justify-center px-2">
                {/* Down arrow on mobile, right arrow on sm+ */}
                <span className="text-2xl font-bold text-gray-400 dark:text-gray-500 sm:hidden">
                  &#8595;
                </span>
                <span className="text-2xl font-bold text-gray-400 dark:text-gray-500 hidden sm:inline">
                  &#8594;
                </span>
                {condition && (
                  <span className="text-xs text-gray-500 dark:text-gray-400 mt-1 whitespace-nowrap">
                    {condition}
                  </span>
                )}
              </div>
            )}

            {/* Pokemon sprite + name + id */}
            <Link
              href={`/pokemon/${step.id}`}
              className="flex flex-col items-center gap-1 p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <div className="relative w-24 h-24">
                <Image
                  src={step.spriteUrl}
                  alt={step.name}
                  fill
                  sizes="96px"
                  className="object-contain"
                />
              </div>
              <span className="text-sm font-semibold capitalize text-gray-900 dark:text-white">
                {step.name}
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {formatPokemonId(step.id)}
              </span>
            </Link>
          </div>
        );
      })}
    </div>
  );
}
