"use client";

import { motion } from "framer-motion";

interface StatBarProps {
  statName: string;
  value: number;
  maxValue?: number;
}

const STAT_LABELS: Record<string, string> = {
  hp: "HP",
  attack: "ATK",
  defense: "DEF",
  "special-attack": "SP.ATK",
  "special-defense": "SP.DEF",
  speed: "SPD",
};

function getBarColor(value: number): string {
  if (value >= 150) return "bg-green-500";
  if (value >= 90) return "bg-yellow-500";
  if (value >= 50) return "bg-orange-500";
  return "bg-red-500";
}

export default function StatBar({
  statName,
  value,
  maxValue = 255,
}: StatBarProps) {
  const label = STAT_LABELS[statName] ?? statName.toUpperCase();
  const percentage = Math.min((value / maxValue) * 100, 100);
  const barColor = getBarColor(value);

  return (
    <div className="flex items-center gap-3">
      <span className="w-16 text-right text-sm font-medium text-gray-600 dark:text-gray-400">
        {label}
      </span>
      <span className="w-10 text-right text-sm font-bold tabular-nums">
        {value}
      </span>
      <div className="flex-1 h-3 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${barColor}`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={maxValue}
        />
      </div>
    </div>
  );
}
