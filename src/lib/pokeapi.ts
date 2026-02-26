// =============================================================================
// PokeAPI REST Client
// Typed fetch wrappers for https://pokeapi.co/api/v2
// =============================================================================

import type {
  PokemonListResponse,
  Pokemon,
  PokemonSpecies,
  EvolutionChainResponse,
} from "@/types/pokemon";

const BASE_URL = "https://pokeapi.co/api/v2";

// -----------------------------------------------------------------------------
// Internal helper
// -----------------------------------------------------------------------------

async function fetchJSON<T>(url: string): Promise<T> {
  const response = await fetch(url);

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("Pokemon not found");
    }
    throw new Error(
      `PokeAPI request failed: ${response.status} ${response.statusText}`
    );
  }

  return response.json() as Promise<T>;
}

// -----------------------------------------------------------------------------
// Public API functions
// -----------------------------------------------------------------------------

/**
 * Fetch a paginated list of Pokemon.
 */
export function fetchPokemonList(
  limit: number = 20,
  offset: number = 0
): Promise<PokemonListResponse> {
  return fetchJSON<PokemonListResponse>(
    `${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`
  );
}

/**
 * Fetch full detail for a single Pokemon by ID or name.
 */
export function fetchPokemon(idOrName: string | number): Promise<Pokemon> {
  return fetchJSON<Pokemon>(`${BASE_URL}/pokemon/${idOrName}`);
}

/**
 * Fetch species information for a Pokemon by ID.
 */
export function fetchPokemonSpecies(id: number): Promise<PokemonSpecies> {
  return fetchJSON<PokemonSpecies>(`${BASE_URL}/pokemon-species/${id}`);
}

/**
 * Fetch an evolution chain by its ID.
 */
export function fetchEvolutionChain(
  id: number
): Promise<EvolutionChainResponse> {
  return fetchJSON<EvolutionChainResponse>(
    `${BASE_URL}/evolution-chain/${id}`
  );
}

/**
 * Fetch both the Pokemon detail and its species info in parallel.
 */
export async function fetchPokemonDetail(
  id: number
): Promise<{ pokemon: Pokemon; species: PokemonSpecies }> {
  const [pokemon, species] = await Promise.all([
    fetchPokemon(id),
    fetchPokemonSpecies(id),
  ]);

  return { pokemon, species };
}
