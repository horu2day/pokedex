interface SkeletonProps {
  className?: string;
  variant?: "card" | "text" | "circle";
}

const variantClasses: Record<string, string> = {
  text: "h-4 w-full rounded",
  card: "h-64 w-full rounded-xl",
  circle: "h-12 w-12 rounded-full",
};

export default function Skeleton({ className, variant = "text" }: SkeletonProps) {
  const baseClasses = "animate-pulse bg-gray-200 dark:bg-gray-700";
  const variantClass = variantClasses[variant];

  return (
    <div
      className={`${baseClasses} ${variantClass}${className ? ` ${className}` : ""}`}
    />
  );
}
