"use client";

import { useFavorites } from "@/hooks/useFavorites";

interface FavoriteButtonProps {
  pokemonId: number;
  size?: "sm" | "md" | "lg";
}

const SIZE_CLASSES = {
  sm: "w-6 h-6",
  md: "w-8 h-8",
  lg: "w-10 h-10",
} as const;

export default function FavoriteButton({
  pokemonId,
  size = "md",
}: FavoriteButtonProps) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const favorited = isFavorite(pokemonId);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    toggleFavorite(pokemonId);
  };

  return (
    <button
      onClick={handleClick}
      aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
      className={`
        ${SIZE_CLASSES[size]}
        flex items-center justify-center
        rounded-full
        transition-all duration-200 ease-in-out
        hover:scale-110 active:scale-95
        focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400
        cursor-pointer
      `}
      type="button"
    >
      {favorited ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className={`${SIZE_CLASSES[size]} text-red-500 drop-shadow-sm transition-transform duration-200`}
        >
          <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
        </svg>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className={`${SIZE_CLASSES[size]} text-gray-400 hover:text-red-400 transition-colors duration-200`}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21.752 9.137a5.494 5.494 0 00-9.753-3.085 5.494 5.494 0 00-9.752 3.085c0 7.18 9.752 12.613 9.752 12.613s9.753-5.433 9.753-12.613z"
          />
        </svg>
      )}
    </button>
  );
}
