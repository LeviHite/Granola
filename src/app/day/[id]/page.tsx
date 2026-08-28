"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import MapView from "@/components/MapView";
import FollowButton from "@/components/FollowButton";
import CoverArt, { coverThemeFromCategories } from "@/components/illustrations/CoverArt";
import AvatarBubble from "@/components/illustrations/AvatarBubble";
import CategoryBadge from "@/components/CategoryBadge";
import { useGranola } from "@/lib/store";
import { formatDate, getTownById } from "@/lib/utils";

export default function DayDetailPage({ params }: { params: { id: string } }) {
  const { idealDays, getUser, getStopsForDay } = useGranola();
  const day = idealDays.find((d) => d.id === params.id);
  if (!day) notFound();

  const author = getUser(day.authorId);
  const town = getTownById(day.townId);
  const stops = getStopsForDay(day);
  if (!author || !town) notFound();

  const theme = day.coverImage || coverThemeFromCategories(stops.map((s) => s.category));
  const mapCenter: [number, number] =
    stops.length > 0 ? [stops[0].lat, stops[0].lng] : [town.lat, town.lng];

  return (
    <div className="space-y-5">
      <div className="relative -mx-4 h-48 overflow-hidden">
        <CoverArt theme={theme} dayId={day.id} priority className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/25 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <Link
            href={`/city/${town.slug}`}
            className="inline-block rounded-full bg-surface/20 px-3 py-0.5 text-xs font-medium text-surface backdrop-blur-sm"
          >
            {town.name}, {town.state}
          </Link>
          <h1 className="font-display mt-2 text-2xl font-bold tracking-tight text-surface drop-shadow-sm">{day.title}</h1>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <Link href={`/profile/${author.id}`} className="flex min-w-0 items-center gap-2.5">
          <AvatarBubble seed={author.name || author.avatar} size={40} />
          <div>
            <p className="text-sm font-medium text-ink">{author.name}</p>
            <p className="text-[11px] text-ink-faint">{formatDate(day.createdAt)}</p>
          </div>
        </Link>
        <FollowButton userId={author.id} compact />
      </div>

      <div>
        <p className="mb-2 font-display text-sm font-bold text-ink">The route</p>
        <MapView
          center={mapCenter}
          zoom={12}
          stops={stops}
          showRoute
          className="h-52 w-full overflow-hidden rounded-xl border border-stone-muted shadow-soft"
        />
      </div>

      <ol className="space-y-3">
        {stops.map((stop, i) => (
          <li key={stop.id}>
            {i > 0 ? (
              <div className="flex justify-center py-1 text-ink-faint" aria-hidden>
                ↓
              </div>
            ) : null}
            <div className="g-card p-4">
              <div className="flex gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-spruce-light font-display text-sm font-semibold text-spruce">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <CategoryBadge category={stop.category} size="sm" />
                    <p className="font-display font-semibold text-ink">{stop.name}</p>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{stop.note}</p>
                  <MapView
                    center={[stop.lat, stop.lng]}
                    zoom={14}
                    stops={[stop]}
                    className="mt-3 h-24 w-full overflow-hidden rounded-lg border border-stone-muted"
                  />
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
