import type { StopCategory } from "@/lib/types";

const LABELS: Record<StopCategory, string> = {
  food: "Eats",
  mountain: "Peaks",
  adventure: "Trail",
  "hidden-gem": "Gem",
  other: "Stop",
};

const BADGE_COLORS: Record<StopCategory, string> = {
  food: "bg-trail-soft text-trail-deep",
  mountain: "bg-spruce-light text-spruce-dark",
  adventure: "bg-gold-soft text-ink",
  "hidden-gem": "bg-lake-soft text-lake-deep",
  other: "bg-meadow-soft text-spruce-dark",
};

export default function CategoryBadge({
  category,
  size = "md",
}: {
  category: StopCategory;
  size?: "sm" | "md" | "lg";
}) {
  const sizes = {
    sm: "px-1.5 py-0.5 text-[10px]",
    md: "px-2 py-0.5 text-[11px]",
    lg: "px-2.5 py-1 text-xs",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full font-bold tracking-wide ${sizes[size]} ${BADGE_COLORS[category]}`}
      title={category}
    >
      {LABELS[category]}
    </span>
  );
}
