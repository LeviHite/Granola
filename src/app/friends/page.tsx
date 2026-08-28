"use client";

import Link from "next/link";
import IdealDayCard from "@/components/IdealDayCard";
import FollowButton from "@/components/FollowButton";
import AvatarBubble from "@/components/illustrations/AvatarBubble";
import { SUGGESTED_FOLLOW_IDS } from "@/data/seed";
import { useGranola } from "@/lib/store";
import { getTownById, idealDaysFromFollowing } from "@/lib/utils";

export default function FriendsPage() {
  const { idealDays, getUser, getStopsForDay, currentUserId, isFollowing } = useGranola();
  const me = getUser(currentUserId);
  const followingIds = me?.followingIds ?? [];
  const feed = idealDaysFromFollowing(idealDays, followingIds);
  const suggestions = SUGGESTED_FOLLOW_IDS.map((id) => getUser(id)).filter(Boolean);

  return (
    <div className="space-y-6">
      <section>
        <h1 className="font-display text-2xl font-bold tracking-tight text-ink">Your crew</h1>
        <p className="mt-1 text-sm text-ink-soft">Ideal days from people you hike and hang with.</p>
      </section>

      {feed.length === 0 ? (
        <div className="rounded-xl border border-dashed border-stone-muted px-6 py-12 text-center">
          <p className="font-display font-semibold text-ink">Your feed is empty</p>
          <p className="mt-1 text-sm text-ink-faint">Follow someone below to see their ideal days.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {feed.map((day) => {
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
          })}
        </div>
      )}

      <section className="g-card p-4">
        <h2 className="font-display text-base font-semibold text-ink">Suggested</h2>
        <p className="mt-1 text-xs text-ink-faint">Locals worth following</p>
        <ul className="mt-4 space-y-4">
          {suggestions.map((user) => {
            if (!user) return null;
            const already = isFollowing(user.id);
            return (
              <li key={user.id} className="flex items-start gap-3">
                <Link href={`/profile/${user.id}`}>
                  <AvatarBubble seed={user.name || user.avatar} size={44} />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link href={`/profile/${user.id}`} className="font-display font-semibold text-ink hover:text-spruce">
                    {user.name}
                  </Link>
                  <p className="mt-0.5 line-clamp-2 text-xs text-ink-faint">{user.bio}</p>
                </div>
                {!already ? <FollowButton userId={user.id} compact /> : null}
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
