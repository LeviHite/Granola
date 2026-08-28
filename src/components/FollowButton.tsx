"use client";

import { useGranola } from "@/lib/store";

export default function FollowButton({ userId, compact }: { userId: string; compact?: boolean }) {
  const { currentUserId, isFollowing, followUser, unfollowUser } = useGranola();
  if (userId === currentUserId) return null;

  const following = isFollowing(userId);

  return (
    <button
      type="button"
      onClick={() => (following ? unfollowUser(userId) : followUser(userId))}
      className={`${following ? "g-btn-ghost" : "g-btn-primary"} ${
        compact ? "px-3 py-1.5 text-xs" : "px-5 py-2 text-sm"
      }`}
    >
      {following ? "Following" : "Follow"}
    </button>
  );
}
