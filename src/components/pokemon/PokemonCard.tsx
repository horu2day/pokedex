"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { TYPE_COLORS } from "@/constants/typeColors";
import { getOfficialArtworkUrl, formatPokemonId } from "@/lib/utils";
import TypeBadge from "./TypeBadge";
import FavoriteButton from "@/components/ui/FavoriteButton";

interface PokemonCardProps {
  id: number;
  name: string;
  types: string[]; // e.g. ["fire", "flying"]
}

export default function PokemonCard({ id, name, types }: PokemonCardProps) {
  const primaryTypeColor = TYPE_COLORS[types[0]] ?? "#888888";
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <Link
        href={`/pokemon/${id}`}
        className="block rounded-2xl p-4 shadow bg-white dark:bg-gray-800/80 backdrop-blur hover:scale-[1.03] hover:shadow-lg transition-all duration-200"
        style={{
          background: `linear-gradient(135deg, ${primaryTypeColor}33 0%, transparent 60%)`,
        }}
      >
        <div className="relative">
          {/* Favorite button in top-left corner */}
          <div className="absolute top-0 left-0 z-10">
            <FavoriteButton pokemonId={id} size="sm" />
          </div>

          {/* Pokemon ID in top-right corner */}
          <span className="absolute top-0 right-0 text-sm font-semibold text-gray-400/60 dark:text-gray-500/60">
            {formatPokemonId(id)}
          </span>

          {/* Pokemon artwork */}
          <div className="flex justify-center pt-2 pb-4">
            <Image
              src={getOfficialArtworkUrl(id)}
              alt={name}
              width={160}
              height={160}
              priority={false}
              placeholder="empty"
              className={`drop-shadow-md transition-opacity duration-300 ${imageLoaded ? "opacity-100" : "opacity-0"}`}
              onLoad={() => setImageLoaded(true)}
            />
          </div>

          {/* Pokemon name */}
          <p className="text-lg font-semibold text-gray-800 dark:text-gray-100">
            {name.charAt(0).toUpperCase() + name.slice(1)}
          </p>

          {/* Type badges */}
          <div className="mt-2 flex gap-2">
            {types.map((type) => (
              <TypeBadge key={type} typeName={type} size="sm" />
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
