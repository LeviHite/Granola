export type StopCategory = "food" | "mountain" | "adventure" | "hidden-gem" | "other";

export type User = {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  followingIds: string[];
};

export type Town = {
  id: string;
  slug: string;
  name: string;
  state: string;
  heroImage: string;
  blurb: string;
  lat: number;
  lng: number;
};

export type Stop = {
  id: string;
  name: string;
  category: StopCategory;
  note: string;
  lat: number;
  lng: number;
};

export type IdealDay = {
  id: string;
  title: string;
  authorId: string;
  townId: string;
  stopIds: string[];
  coverImage: string;
  createdAt: string;
};

export type DraftStop = {
  tempId: string;
  name: string;
  category: StopCategory;
  note: string;
  lat: number;
  lng: number;
};

export const STOP_CATEGORIES: { value: StopCategory; label: string }[] = [
  { value: "food", label: "Food" },
  { value: "mountain", label: "Mountain" },
  { value: "adventure", label: "Adventure" },
  { value: "hidden-gem", label: "Hidden gem" },
  { value: "other", label: "Other" },
];
