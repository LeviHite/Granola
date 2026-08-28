import type { IdealDay, Stop, Town, User } from "@/lib/types";

export const CURRENT_USER_ID = "u-me";

export const users: User[] = [
  {
    id: CURRENT_USER_ID,
    name: "You",
    avatar: "you",
    bio: "Building my collection of perfect days, one town at a time.",
    followingIds: ["u-maya", "u-james", "u-sloane"],
  },
  {
    id: "u-maya",
    name: "Maya Chen",
    avatar: "maya",
    bio: "Weekend hiker. Always chasing the best coffee before the trailhead.",
    followingIds: ["u-james"],
  },
  {
    id: "u-james",
    name: "James Okonkwo",
    avatar: "james",
    bio: "Travel writer. I map towns by what I'd eat, climb, and wander past twice.",
    followingIds: ["u-maya", "u-sloane"],
  },
  {
    id: "u-sloane",
    name: "Sloane Rivera",
    avatar: "sloane",
    bio: "Local in three cities. Hidden gems only — no tourist traps.",
    followingIds: ["u-maya"],
  },
  {
    id: "u-eli",
    name: "Eli Park",
    avatar: "eli",
    bio: "Bikepacker & brewery scout. If it's uphill, I'm interested.",
    followingIds: [],
  },
];

export const towns: Town[] = [
  {
    id: "t-asheville",
    slug: "asheville",
    name: "Asheville",
    state: "NC",
    heroImage: "asheville",
    blurb: "Blue Ridge mornings, farm tables, and alleys full of murals — a town best walked slowly.",
    lat: 35.5951,
    lng: -82.5515,
  },
  {
    id: "t-bend",
    slug: "bend",
    name: "Bend",
    state: "OR",
    heroImage: "bend",
    blurb: "Desert pine, cold river swims, and volcanoes on the horizon. Oregon's outdoor living room.",
    lat: 44.0582,
    lng: -121.3153,
  },
  {
    id: "t-burlington",
    slug: "burlington",
    name: "Burlington",
    state: "VT",
    heroImage: "burlington",
    blurb: "Lake Champlain breezes, brick sidewalks, and maple everything before the mountain loop.",
    lat: 44.4759,
    lng: -73.2121,
  },
];

export const stops: Stop[] = [
  { id: "s1", name: "Biscuit Head", category: "food", note: "Cathead biscuit, gravy on the side.", lat: 35.594, lng: -82.551 },
  { id: "s2", name: "Craggy Gardens", category: "mountain", note: "Rhododendron tunnel in June.", lat: 35.704, lng: -82.375 },
  { id: "s3", name: "River Arts District", category: "hidden-gem", note: "Studio hops + river walk.", lat: 35.578, lng: -82.564 },
  { id: "s4", name: "Blue Ridge Parkway overlook", category: "adventure", note: "Golden hour pull-off, bring a jacket.", lat: 35.668, lng: -82.421 },
  { id: "s5", name: "Curate", category: "food", note: "Tapas-style dinner — book ahead.", lat: 35.592, lng: -82.553 },
  { id: "s6", name: "Smith Rock", category: "adventure", note: "Misery Ridge loop if legs allow.", lat: 44.367, lng: -121.14 },
  { id: "s7", name: "Spork", category: "food", note: "Lunch cart turned cult favorite.", lat: 44.058, lng: -121.313 },
  { id: "s8", name: "Tumalo Falls", category: "mountain", note: "Short hike, big payoff.", lat: 44.096, lng: -121.346 },
  { id: "s9", name: "Deschutes River float", category: "adventure", note: "Rent tubes downtown, float east.", lat: 44.062, lng: -121.308 },
  { id: "s10", name: "Crux Fermentation", category: "food", note: "Pizza + IPA on the lawn.", lat: 44.055, lng: -121.301 },
  { id: "s11", name: "Waterfront sunset", category: "hidden-gem", note: "Bench by the boardwalk — bring cider.", lat: 44.479, lng: -73.22 },
  { id: "s12", name: "Church Street brunch", category: "food", note: "Penny Cluse — expect a wait, worth it.", lat: 44.476, lng: -73.212 },
  { id: "s13", name: "Shelburne orchards", category: "hidden-gem", note: "Pick-your-own if season aligns.", lat: 44.395, lng: -73.221 },
  { id: "s14", name: "Mount Philo", category: "mountain", note: "Easy summit, lake views all day.", lat: 44.352, lng: -73.214 },
];

export const idealDays: IdealDay[] = [
  {
    id: "d1",
    title: "My Ideal Mountain Day",
    authorId: "u-maya",
    townId: "t-asheville",
    stopIds: ["s1", "s2", "s4", "s5"],
    coverImage: "mountain-sun",
    createdAt: "2026-03-12T10:00:00Z",
  },
  {
    id: "d2",
    title: "Rainy Day Asheville",
    authorId: "u-james",
    townId: "t-asheville",
    stopIds: ["s1", "s3", "s5"],
    coverImage: "food-crawl",
    createdAt: "2026-02-28T14:30:00Z",
  },
  {
    id: "d3",
    title: "Bend Before Dark",
    authorId: "u-sloane",
    townId: "t-bend",
    stopIds: ["s7", "s8", "s10"],
    coverImage: "lake-day",
    createdAt: "2026-04-01T09:00:00Z",
  },
  {
    id: "d4",
    title: "Full Send Bend",
    authorId: "u-eli",
    townId: "t-bend",
    stopIds: ["s6", "s9", "s10"],
    coverImage: "adventure",
    createdAt: "2026-03-20T11:00:00Z",
  },
  {
    id: "d5",
    title: "Soft Vermont Sunday",
    authorId: "u-maya",
    townId: "t-burlington",
    stopIds: ["s12", "s11", "s14"],
    coverImage: "lake-day",
    createdAt: "2026-01-15T08:00:00Z",
  },
  {
    id: "d6",
    title: "Orchard & Overlook",
    authorId: "u-james",
    townId: "t-burlington",
    stopIds: ["s13", "s14", "s11"],
    coverImage: "mountain-sun",
    createdAt: "2026-02-10T16:00:00Z",
  },
];

export const SUGGESTED_FOLLOW_IDS = ["u-eli", "u-sloane"];

export const COVER_THEMES = ["mountain-sun", "food-crawl", "lake-day", "adventure", "default"] as const;
