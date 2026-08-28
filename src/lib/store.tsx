"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { CURRENT_USER_ID, idealDays as seedDays, stops as seedStops, users as seedUsers } from "@/data/seed";
import type { DraftStop, IdealDay, Stop, User } from "@/lib/types";

type GranolaStore = {
  users: User[];
  stops: Stop[];
  idealDays: IdealDay[];
  currentUserId: string;
  followUser: (userId: string) => void;
  unfollowUser: (userId: string) => void;
  isFollowing: (userId: string) => boolean;
  addIdealDay: (day: IdealDay, newStops: Stop[]) => void;
  getUser: (id: string) => User | undefined;
  getStop: (id: string) => Stop | undefined;
  getStopsForDay: (day: IdealDay) => Stop[];
};

const GranolaContext = createContext<GranolaStore | null>(null);

export function GranolaProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>(() =>
    seedUsers.map((u) => ({ ...u, followingIds: [...u.followingIds] })),
  );
  const [stops, setStops] = useState<Stop[]>(() => [...seedStops]);
  const [idealDays, setIdealDays] = useState<IdealDay[]>(() => [...seedDays]);

  const currentUser = users.find((u) => u.id === CURRENT_USER_ID)!;

  const followUser = useCallback((userId: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === CURRENT_USER_ID && !u.followingIds.includes(userId)
          ? { ...u, followingIds: [...u.followingIds, userId] }
          : u,
      ),
    );
  }, []);

  const unfollowUser = useCallback((userId: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === CURRENT_USER_ID
          ? { ...u, followingIds: u.followingIds.filter((id) => id !== userId) }
          : u,
      ),
    );
  }, []);

  const isFollowing = useCallback(
    (userId: string) => currentUser.followingIds.includes(userId),
    [currentUser.followingIds],
  );

  const addIdealDay = useCallback((day: IdealDay, newStops: Stop[]) => {
    setStops((prev) => [...prev, ...newStops]);
    setIdealDays((prev) => [day, ...prev]);
  }, []);

  const getUser = useCallback((id: string) => users.find((u) => u.id === id), [users]);
  const getStop = useCallback((id: string) => stops.find((s) => s.id === id), [stops]);
  const getStopsForDay = useCallback(
    (day: IdealDay) => day.stopIds.map((id) => stops.find((s) => s.id === id)).filter(Boolean) as Stop[],
    [stops],
  );

  const value = useMemo(
    () => ({
      users,
      stops,
      idealDays,
      currentUserId: CURRENT_USER_ID,
      followUser,
      unfollowUser,
      isFollowing,
      addIdealDay,
      getUser,
      getStop,
      getStopsForDay,
    }),
    [users, stops, idealDays, followUser, unfollowUser, isFollowing, addIdealDay, getUser, getStop, getStopsForDay],
  );

  return <GranolaContext.Provider value={value}>{children}</GranolaContext.Provider>;
}

export function useGranola() {
  const ctx = useContext(GranolaContext);
  if (!ctx) throw new Error("useGranola must be used within GranolaProvider");
  return ctx;
}

export function draftStopToStop(draft: DraftStop, id: string): Stop {
  return {
    id,
    name: draft.name,
    category: draft.category,
    note: draft.note,
    lat: draft.lat,
    lng: draft.lng,
  };
}
