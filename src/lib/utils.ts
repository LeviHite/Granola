import { towns } from "@/data/seed";
import type { IdealDay, Stop, Town } from "@/lib/types";

export function getTownBySlug(slug: string): Town | undefined {
  return towns.find((t) => t.slug === slug);
}

export function getTownById(id: string): Town | undefined {
  return towns.find((t) => t.id === id);
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

export function idealDaysForTown(days: IdealDay[], townId: string): IdealDay[] {
  return [...days].filter((d) => d.townId === townId).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function idealDaysFromFollowing(days: IdealDay[], followingIds: string[]): IdealDay[] {
  return [...days]
    .filter((d) => followingIds.includes(d.authorId))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function idealDaysForUser(days: IdealDay[], userId: string): IdealDay[] {
  return [...days].filter((d) => d.authorId === userId).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function followerCount(users: { id: string; followingIds: string[] }[], userId: string): number {
  return users.filter((u) => u.followingIds.includes(userId)).length;
}

export function uniqueStopsForTownDays(days: IdealDay[], getStop: (id: string) => Stop | undefined): Stop[] {
  const seen = new Set<string>();
  const out: Stop[] = [];
  for (const day of days) {
    for (const stopId of day.stopIds) {
      if (seen.has(stopId)) continue;
      const stop = getStop(stopId);
      if (stop) {
        seen.add(stopId);
        out.push(stop);
      }
    }
  }
  return out;
}

export function daysIncludingStop(days: IdealDay[], stopId: string): IdealDay[] {
  return days.filter((d) => d.stopIds.includes(stopId));
}
