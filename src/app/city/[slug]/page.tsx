"use client";

import { useMemo, useState } from "react";
import { notFound } from "next/navigation";
import IdealDayCard from "@/components/IdealDayCard";
import MapView from "@/components/MapView";
import TownScene from "@/components/illustrations/TownScene";
import { useGranola } from "@/lib/store";
import { daysIncludingStop, getTownBySlug, idealDaysForTown, uniqueStopsForTownDays } from "@/lib/utils";

export default function CityPage({ params }: { params: { slug: string } }) {
  const town = getTownBySlug(params.slug);
  const { idealDays, getUser, getStop, getStopsForDay } = useGranola();
  const [activeStopId, setActiveStopId] = useState<string | null>(null);

  const townDays = useMemo(
    () => (town ? idealDaysForTown(idealDays, town.id) : []),
    [idealDays, town],
  );

  const allStops = useMemo(
    () => (town ? uniqueStopsForTownDays(townDays, getStop) : []),
    [town, townDays, getStop],
  );

  const highlightedDayIds = useMemo(() => {
    if (!activeStopId) return new Set<string>();
    return new Set(daysIncludingStop(townDays, activeStopId).map((d) => d.id));
  }, [activeStopId, townDays]);

  if (!town) notFound();

  function handleStopClick(stopId: string) {
    setActiveStopId(stopId);
    const related = daysIncludingStop(townDays, stopId);
    const first = related[0];
    if (first) {
      document.getElementById(`day-card-${first.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  return (
    <div className="space-y-5">
      <div className="relative -mx-4 h-44 overflow-hidden">
        <TownScene slug={town.slug} className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/25 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <h1 className="font-display text-2xl font-bold tracking-tight text-surface drop-shadow-sm">
            {town.name}, {town.state}
          </h1>
          <p className="mt-1 text-sm text-surface/90">{town.blurb}</p>
        </div>
      </div>

      <section>
        <h2 className="font-display text-base font-bold text-ink">Trail map</h2>
        <p className="mb-2 text-xs text-ink-faint">Tap a pin to jump to related ideal days</p>
        <MapView
          center={[town.lat, town.lng]}
          zoom={11}
          stops={allStops}
          activeStopId={activeStopId}
          onStopClick={handleStopClick}
          className="h-56 w-full overflow-hidden rounded-xl border border-stone-muted shadow-soft"
        />
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-base font-semibold text-ink">
          {townDays.length} ideal day{townDays.length === 1 ? "" : "s"}
        </h2>
        {townDays.map((day) => {
          const author = getUser(day.authorId);
          if (!author) return null;
          return (
            <IdealDayCard
              key={day.id}
              id={`day-card-${day.id}`}
              day={day}
              author={author}
              stops={getStopsForDay(day)}
              town={town}
              highlighted={highlightedDayIds.has(day.id)}
            />
          );
        })}
      </section>
    </div>
  );
}
