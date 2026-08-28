import Image from "next/image";
import type { StopCategory } from "@/lib/types";
import { COVER_PHOTOS, coverPhoto } from "@/lib/photos";

export function coverThemeFromCategories(categories: StopCategory[]): string {
  if (categories.includes("mountain")) return "mountain-sun";
  if (categories.filter((c) => c === "food").length >= 2) return "food-crawl";
  if (categories.includes("adventure")) return "adventure";
  if (categories.includes("hidden-gem")) return "lake-day";
  return "default";
}

export { COVER_PHOTOS };

export default function CoverArt({
  theme,
  dayId,
  className = "",
  priority = false,
}: {
  theme: string;
  dayId?: string;
  className?: string;
  priority?: boolean;
}) {
  const photo = coverPhoto(theme, dayId);
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        priority={priority}
        sizes="(max-width: 420px) 100vw, 420px"
        className="object-cover"
      />
    </div>
  );
}
