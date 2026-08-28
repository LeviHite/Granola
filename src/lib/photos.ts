/** Curated aesthetic Unsplash photos — travel / outdoors review vibe. */

export type Photo = {
  src: string;
  alt: string;
};

function u(id: string, w = 1200) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
}

export const TOWN_PHOTOS: Record<string, Photo> = {
  asheville: {
    src: u("photo-1506905925346-21bda4d32df4"),
    alt: "Blue Ridge mountain ridgeline at golden hour",
  },
  bend: {
    src: u("photo-1469854523086-cc02fe5d8800"),
    alt: "Desert highway toward volcanic peaks",
  },
  burlington: {
    src: u("photo-1439066615861-d1af74d74000"),
    alt: "Still lake water under soft morning light",
  },
};

export const COVER_PHOTOS: Record<string, Photo> = {
  "mountain-sun": {
    src: u("photo-1464822759023-fed622ff2c3b"),
    alt: "Sunlit alpine peaks above the clouds",
  },
  "food-crawl": {
    src: u("photo-1414235077428-338989a2e8c0"),
    alt: "Shared plates on a warm wood table",
  },
  "lake-day": {
    src: u("photo-1501785888041-af3ef285b470"),
    alt: "Mirror lake surrounded by evergreen hills",
  },
  adventure: {
    src: u("photo-1551632811-561732d1e306"),
    alt: "Hikers on a ridge with big sky",
  },
  default: {
    src: u("photo-1441974231531-c6227db76b6e"),
    alt: "Sunbeams through a deep forest trail",
  },
};

/** Extra unique covers per ideal day for variety in the feed. */
export const DAY_COVER_PHOTOS: Record<string, Photo> = {
  d1: {
    src: u("photo-1486870591958-9b9d0d1dda99"),
    alt: "Misty mountain overlook",
  },
  d2: {
    src: u("photo-1559339352-11d035aa65de"),
    alt: "Rainy downtown cafe window light",
  },
  d3: {
    src: u("photo-1500530855697-b586d89ba3ee"),
    alt: "Pine forest road at dusk",
  },
  d4: {
    src: u("photo-1682687220063-4742bd7fd538"),
    alt: "Rock climbing adventure landscape",
  },
  d5: {
    src: u("photo-1476514525535-07fb3b4ae5f1"),
    alt: "Dock on a calm lake at sunrise",
  },
  d6: {
    src: u("photo-1448375240586-882707db888b"),
    alt: "Autumn orchard path in soft light",
  },
};

export function townPhoto(slug: string): Photo {
  return TOWN_PHOTOS[slug] ?? COVER_PHOTOS.default;
}

export function coverPhoto(themeOrKey: string, dayId?: string): Photo {
  if (dayId && DAY_COVER_PHOTOS[dayId]) return DAY_COVER_PHOTOS[dayId];
  return COVER_PHOTOS[themeOrKey] ?? COVER_PHOTOS.default;
}
