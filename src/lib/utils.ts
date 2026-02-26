// =============================================================================
// Utility Functions for Pokedex
// =============================================================================

import type { ChainLink, FlatEvolutionStep } from '@/types/pokemon';

// -----------------------------------------------------------------------------
// Sprite / Artwork URL helpers
// -----------------------------------------------------------------------------

export function getOfficialArtworkUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

export function getSpriteUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

export function getAnimatedSpriteUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/${id}.gif`;
}

// -----------------------------------------------------------------------------
// Color utilities
// -----------------------------------------------------------------------------

/**
 * Determines whether white or dark text should be used on a given background
 * color for optimal readability, using the luminance formula:
 *   (0.299 * R + 0.587 * G + 0.114 * B) / 255
 */
export function getContrastTextColor(hexColor: string): string {
  const hex = hexColor.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);

  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

  return luminance <= 0.5 ? '#FFFFFF' : '#333333';
}

// -----------------------------------------------------------------------------
// Text formatting
// -----------------------------------------------------------------------------

/**
 * Cleans PokeAPI flavor text by replacing control characters (\n, \f, \r, etc.)
 * with spaces and collapsing consecutive whitespace into a single space.
 */
export function cleanFlavorText(text: string): string {
  return text
    .replace(/[\n\f\r\t\v\u00ad\u200b]/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/**
 * Formats a Pokemon ID as a 3-digit zero-padded string with a # prefix.
 * e.g. 1 -> '#001', 25 -> '#025', 150 -> '#150'
 */
export function formatPokemonId(id: number): string {
  return `#${String(id).padStart(3, '0')}`;
}

// -----------------------------------------------------------------------------
// URL parsing
// -----------------------------------------------------------------------------

/**
 * Extracts the numeric ID from a PokeAPI resource URL.
 * e.g. 'https://pokeapi.co/api/v2/pokemon/25/' -> 25
 */
export function extractIdFromUrl(url: string): number {
  const segments = url.replace(/\/$/, '').split('/');
  return Number(segments[segments.length - 1]);
}

// -----------------------------------------------------------------------------
// Evolution chain helpers
// -----------------------------------------------------------------------------

/**
 * Recursively flattens the nested ChainLink evolution tree into a flat array
 * of FlatEvolutionStep objects suitable for UI rendering.
 * Handles branching evolutions (e.g. Eevee) by processing all evolves_to entries.
 */
export function flattenEvolutionChain(chain: ChainLink): FlatEvolutionStep[] {
  const steps: FlatEvolutionStep[] = [];

  function walk(link: ChainLink): void {
    const id = extractIdFromUrl(link.species.url);
    const detail = link.evolution_details[0] ?? null;

    steps.push({
      id,
      name: link.species.name,
      spriteUrl: getOfficialArtworkUrl(id),
      level: detail?.min_level ?? null,
      trigger: detail?.trigger.name ?? null,
      item: detail?.item?.name ?? null,
    });

    for (const child of link.evolves_to) {
      walk(child);
    }
  }

  walk(chain);
  return steps;
}
