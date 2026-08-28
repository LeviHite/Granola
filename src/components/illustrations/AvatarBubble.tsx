const PALETTES = [
  { bg: "#2D6A4F", fg: "#D8F3DC" },
  { bg: "#1D6FA5", fg: "#CAE9F5" },
  { bg: "#D4A373", fg: "#1A2E22" },
  { bg: "#52B788", fg: "#1B4332" },
  { bg: "#E9B44C", fg: "#1A2E22" },
];

function paletteForSeed(seed: string) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h + seed.charCodeAt(i) * (i + 1)) | 0;
  return PALETTES[Math.abs(h) % PALETTES.length];
}

function initialsFromSeed(seed: string) {
  const parts = seed.replace(/[^a-zA-Z\s]/g, " ").trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  if (parts[0]?.length >= 2) return parts[0].slice(0, 2).toUpperCase();
  return (seed.slice(0, 2) || "??").toUpperCase();
}

export default function AvatarBubble({ seed, size = 36 }: { seed: string; size?: number }) {
  const p = paletteForSeed(seed);
  const initials = initialsFromSeed(seed);
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full font-display font-bold tracking-tight ring-2 ring-surface"
      style={{
        width: size,
        height: size,
        fontSize: Math.max(10, size * 0.32),
        background: p.bg,
        color: p.fg,
      }}
      aria-hidden
    >
      {initials}
    </span>
  );
}
