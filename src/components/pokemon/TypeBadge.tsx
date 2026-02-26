"use client";

import { TYPE_COLORS } from "@/constants/typeColors";
import { getContrastTextColor } from "@/lib/utils";

interface TypeBadgeProps {
  typeName: string;
  size?: "sm" | "md" | "lg";
}

const sizeClasses: Record<string, string> = {
  sm: "text-xs px-2 py-0.5",
  md: "text-sm px-3 py-1",
  lg: "text-base px-4 py-1.5",
};

export default function TypeBadge({ typeName, size = "md" }: TypeBadgeProps) {
  const backgroundColor = TYPE_COLORS[typeName] ?? "#888888";
  const color = getContrastTextColor(backgroundColor);

  return (
    <span
      className={`inline-block rounded-full font-semibold leading-none ${sizeClasses[size]}`}
      style={{ backgroundColor, color }}
      aria-label={`Type: ${typeName}`}
    >
      {typeName.charAt(0).toUpperCase() + typeName.slice(1)}
    </span>
  );
}
