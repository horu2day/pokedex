"use client";

import { TYPE_NAMES, TYPE_COLORS } from "@/constants/typeColors";
import { getContrastTextColor } from "@/lib/utils";

interface TypeFilterProps {
  selectedTypes: string[];
  onChange: (types: string[]) => void;
}

export default function TypeFilter({ selectedTypes, onChange }: TypeFilterProps) {
  function handleToggle(type: string) {
    if (selectedTypes.includes(type)) {
      onChange(selectedTypes.filter((t) => t !== type));
    } else {
      onChange([...selectedTypes, type]);
    }
  }

  return (
    <div className="flex gap-2 overflow-x-auto md:flex-wrap pb-2 md:pb-0">
      {TYPE_NAMES.map((type) => {
        const color = TYPE_COLORS[type] ?? "#888888";
        const isSelected = selectedTypes.includes(type);
        const label = type.charAt(0).toUpperCase() + type.slice(1);

        return (
          <button
            key={type}
            type="button"
            onClick={() => handleToggle(type)}
            className="flex-shrink-0 rounded-full px-3 py-1.5 text-sm font-medium transition-all duration-150 cursor-pointer"
            style={
              isSelected
                ? {
                    backgroundColor: color,
                    color: getContrastTextColor(color),
                    border: `2px solid ${color}`,
                  }
                : {
                    backgroundColor: `${color}18`,
                    color: color,
                    border: `2px solid ${color}`,
                  }
            }
            aria-pressed={isSelected}
            aria-label={`Filter by ${label} type`}
          >
            {label}
          </button>
        );
      })}

      {selectedTypes.length > 0 && (
        <button
          type="button"
          onClick={() => onChange([])}
          className="flex-shrink-0 rounded-full px-3 py-1.5 text-sm font-medium transition-all duration-150 cursor-pointer border-2 border-gray-300 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
          aria-label="Clear all type filters"
        >
          Clear All
        </button>
      )}
    </div>
  );
}
