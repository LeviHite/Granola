import Link from "next/link";
import type { IdealDay, Stop, Town, User } from "@/lib/types";
import CoverArt, { coverThemeFromCategories } from "@/components/illustrations/CoverArt";
import AvatarBubble from "@/components/illustrations/AvatarBubble";
import CategoryBadge from "@/components/CategoryBadge";
import { formatDate, getTownById } from "@/lib/utils";

type IdealDayCardProps = {
  day: IdealDay;
  author: User;
  stops: Stop[];
  town?: Town;
  highlighted?: boolean;
  id?: string;
};

export default function IdealDayCard({ day, author, stops, town, highlighted, id }: IdealDayCardProps) {
  const resolvedTown = town ?? getTownById(day.townId);
  const preview = stops.slice(0, 3);
  const theme = day.coverImage || coverThemeFromCategories(stops.map((s) => s.category));

  return (
    <Link
      href={`/day/${day.id}`}
      id={id}
      className={`g-card block ${highlighted ? "ring-2 ring-spruce/40" : ""}`}
    >
      <div className="relative h-36 w-full overflow-hidden">
        <CoverArt theme={theme} dayId={day.id} className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/20 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3">
          <p className="font-display text-lg font-bold leading-tight text-surface drop-shadow-sm">{day.title}</p>
          {resolvedTown ? (
            <p className="mt-0.5 text-xs font-medium text-surface/85">
              {resolvedTown.name}, {resolvedTown.state}
            </p>
          ) : null}
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 px-3.5 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <AvatarBubble seed={author.name || author.avatar} size={32} />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-ink">{author.name}</p>
            <p className="text-[11px] text-ink-faint">
              {formatDate(day.createdAt)} · {stops.length} stops
            </p>
          </div>
        </div>
        <div className="flex shrink-0 gap-1">
          {preview.map((s) => (
            <CategoryBadge key={s.id} category={s.category} size="sm" />
          ))}
        </div>
      </div>
    </Link>
  );
}
