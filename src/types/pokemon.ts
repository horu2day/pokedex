// =============================================================================
// PokeAPI TypeScript Interfaces
// Comprehensive type definitions for PokeAPI REST API responses
// API Reference: https://pokeapi.co/docs/v2
// =============================================================================

// -----------------------------------------------------------------------------
// Shared / Reusable
// -----------------------------------------------------------------------------

export interface NamedAPIResource {
  name: string;
  url: string;
}

// -----------------------------------------------------------------------------
// Pokemon List
// -----------------------------------------------------------------------------

export interface PokemonListItem {
  name: string;
  url: string;
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}

// -----------------------------------------------------------------------------
// Pokemon Detail
// -----------------------------------------------------------------------------

export interface PokemonType {
  slot: number;
  type: NamedAPIResource;
}

export interface PokemonStat {
  base_stat: number;
  effort: number;
  stat: NamedAPIResource;
}

export interface PokemonAbility {
  ability: NamedAPIResource;
  is_hidden: boolean;
  slot: number;
}

export interface PokemonSprites {
  front_default: string | null;
  front_shiny: string | null;
  other: {
    "official-artwork": {
      front_default: string | null;
      front_shiny: string | null;
    };
    home: {
      front_default: string | null;
    };
    showdown: {
      front_default: string | null;
    };
  };
}

export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number;
  types: PokemonType[];
  stats: PokemonStat[];
  abilities: PokemonAbility[];
  sprites: PokemonSprites;
  species: NamedAPIResource;
  cries: {
    latest: string | null;
    legacy: string | null;
  };
}

// -----------------------------------------------------------------------------
// Pokemon Species
// -----------------------------------------------------------------------------

export interface FlavorTextEntry {
  flavor_text: string;
  language: NamedAPIResource;
  version: NamedAPIResource;
}

export interface Genus {
  genus: string;
  language: NamedAPIResource;
}

export interface PokemonSpecies {
  id: number;
  name: string;
  flavor_text_entries: FlavorTextEntry[];
  genera: Genus[];
  evolution_chain: {
    url: string;
  };
  habitat: NamedAPIResource | null;
  generation: NamedAPIResource;
  color: NamedAPIResource;
  shape: NamedAPIResource | null;
  is_legendary: boolean;
  is_mythical: boolean;
  is_baby: boolean;
  capture_rate: number;
  base_happiness: number;
  growth_rate: NamedAPIResource;
  varieties: {
    is_default: boolean;
    pokemon: NamedAPIResource;
  }[];
}

// -----------------------------------------------------------------------------
// Evolution Chain
// -----------------------------------------------------------------------------

export interface EvolutionDetail {
  trigger: NamedAPIResource;
  min_level: number | null;
  min_happiness: number | null;
  item: NamedAPIResource | null;
  held_item: NamedAPIResource | null;
  time_of_day: string;
  known_move: NamedAPIResource | null;
  known_move_type: NamedAPIResource | null;
  location: NamedAPIResource | null;
  needs_overworld_rain: boolean;
  party_species: NamedAPIResource | null;
  party_type: NamedAPIResource | null;
  relative_physical_stats: number | null;
  trade_species: NamedAPIResource | null;
  turn_upside_down: boolean;
  gender: number | null;
}

export interface ChainLink {
  species: NamedAPIResource;
  evolution_details: EvolutionDetail[];
  evolves_to: ChainLink[];
  is_baby: boolean;
}

export interface EvolutionChainResponse {
  id: number;
  chain: ChainLink;
}

// -----------------------------------------------------------------------------
// Flattened Evolution (for UI display)
// -----------------------------------------------------------------------------

export interface FlatEvolutionStep {
  id: number;
  name: string;
  spriteUrl: string;
  level: number | null;
  trigger: string | null;
  item: string | null;
}
