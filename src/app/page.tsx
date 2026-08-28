"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { towns } from "@/data/seed";
import IdealDayCard from "@/components/IdealDayCard";
import { townPhoto } from "@/lib/photos";
import { useGranola } from "@/lib/store";
import { getTownById } from "@/lib/utils";

export default function HomePage() {
  const { idealDays, getUser, getStopsForDay } = useGranola();
  const [query, setQuery] = useState("");
  const [townFilter, setTownFilter] = useState<string | "all">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...idealDays]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .filter((day) => {
        if (townFilter !== "all" && day.townId !== townFilter) return false;
        const town = getTownById(day.townId);
        const author = getUser(day.authorId);
        const hay = [day.title, town?.name, town?.state, author?.name].filter(Boolean).join(" ").toLowerCase();
        return !q || hay.includes(q);
      });
  }, [idealDays, query, townFilter, getUser]);

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border-2 border-spruce/10 bg-surface/80 p-4 shadow-soft">
        <p className="text-[11px] font-bold uppercase tracking-wider text-lake-deep">Lace up</p>
        <h1 className="font-display mt-1 text-2xl font-bold leading-tight tracking-tight text-ink">
          Pack an ideal day
        </h1>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-soft">
          Trail mornings, lake afternoons, and dinner spots — whole itineraries from people who actually go.
        </p>
      </section>

      <div className="space-y-3">
        <input
          type="search"
          placeholder="Search by town or title"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="g-input"
        />
        <div className="flex gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setTownFilter("all")}
            className={`g-pill ${townFilter === "all" ? "g-pill-active" : ""}`}
          >
            All towns
          </button>
          {towns.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTownFilter(t.id)}
              className={`g-pill ${townFilter === t.id ? "g-pill-active" : ""}`}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>

      <div className="-mx-1 flex gap-3 overflow-x-auto px-1 pb-1">
        {towns.map((t) => {
          const photo = townPhoto(t.slug);
          return (
            <Link
              key={t.id}
              href={`/city/${t.slug}`}
              className="relative h-28 w-36 shrink-0 overflow-hidden rounded-2xl shadow-soft ring-1 ring-spruce/10 transition hover:-translate-y-0.5 hover:shadow-lift"
            >
              <Image src={photo.src} alt={photo.alt} fill sizes="144px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-transparent" />
              <div className="absolute bottom-2 left-2.5 right-2">
                <p className="font-display text-sm font-bold text-surface">{t.name}</p>
                <p className="text-[10px] font-medium text-surface/80">{t.state}</p>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-stone-muted px-6 py-12 text-center">
            <p className="font-display text-base font-semibold text-ink">No matches</p>
            <p className="mt-1 text-sm text-ink-faint">
              Try another town or{" "}
              <Link href="/create" className="font-medium text-spruce underline-offset-2 hover:underline">
                create your own day
              </Link>
            </p>
          </div>
        ) : (
          filtered.map((day) => {
            const author = getUser(day.authorId);
            if (!author) return null;
            return (
              <IdealDayCard
                key={day.id}
                day={day}
                author={author}
                stops={getStopsForDay(day)}
                town={getTownById(day.townId)}
              />
            );
          })
        )}
      </div>
    </div>
  );
}
