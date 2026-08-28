"use client";

import Link from "next/link";
import IdealDayCard from "@/components/IdealDayCard";
import FollowButton from "@/components/FollowButton";
import AvatarBubble from "@/components/illustrations/AvatarBubble";
import { useGranola } from "@/lib/store";
import { followerCount, idealDaysForUser } from "@/lib/utils";

export default function ProfilePage({ params }: { params: { id: string } }) {
  const { users, idealDays, getUser, getStopsForDay, currentUserId } = useGranola();
  const user = getUser(params.id);
  if (!user) {
    return <p className="py-12 text-center text-sm text-ink-faint">User not found.</p>;
  }

  const isSelf = user.id === currentUserId;
  const days = idealDaysForUser(idealDays, user.id);
  const followers = followerCount(users, user.id);
  const following = user.followingIds.length;

  return (
    <div className="space-y-5">
      <div className="flex flex-col items-center rounded-xl border border-stone-muted bg-surface px-6 py-8 text-center shadow-soft">
        <AvatarBubble seed={user.name || user.avatar} size={72} />
        <h1 className="font-display mt-3 text-xl font-semibold tracking-tight text-ink">{user.name}</h1>
        <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-soft">{user.bio}</p>
        <div className="mt-4 flex gap-8 text-sm">
          <span>
            <span className="font-display text-lg font-semibold text-spruce">{followers}</span>
            <span className="ml-1 text-ink-faint">followers</span>
          </span>
          <span>
            <span className="font-display text-lg font-semibold text-ink">{following}</span>
            <span className="ml-1 text-ink-faint">following</span>
          </span>
        </div>
        {!isSelf ? (
          <div className="mt-4">
            <FollowButton userId={user.id} />
          </div>
        ) : (
          <Link href="/create" className="g-btn-primary mt-4 inline-block px-6 py-2.5">
            New ideal day
          </Link>
        )}
      </div>

      <section className="space-y-4">
        <h2 className="font-display text-base font-semibold text-ink">
          {isSelf ? "Your ideal days" : `${user.name.split(" ")[0]}'s days`}
        </h2>
        {days.length === 0 ? (
          <div className="rounded-xl border border-dashed border-stone-muted px-6 py-10 text-center">
            <p className="font-display font-semibold text-ink">No days posted yet</p>
          </div>
        ) : (
          days.map((day) => (
            <IdealDayCard key={day.id} day={day} author={user} stops={getStopsForDay(day)} />
          ))
        )}
      </section>
    </div>
  );
}
