import L from "leaflet";
import type { StopCategory } from "@/lib/types";

const PIN_COLORS: Record<StopCategory, string> = {
  food: "#D4A373",
  mountain: "#2D6A4F",
  adventure: "#E9B44C",
  "hidden-gem": "#4EA8DE",
  other: "#52B788",
};

function pinHtml(category: StopCategory, active: boolean) {
  const color = PIN_COLORS[category] ?? PIN_COLORS.other;
  const scale = active ? 1.15 : 1;
  return `<div style="
    transform: scale(${scale});
    width:22px;height:28px;
    filter: drop-shadow(0 2px 3px rgba(26,46,34,0.3));
  ">
    <svg width="22" height="28" viewBox="0 0 22 28" xmlns="http://www.w3.org/2000/svg">
      <path d="M11 0C5.5 0 1 4.4 1 9.8c0 6.6 10 18.2 10 18.2S21 16.4 21 9.8C21 4.4 16.5 0 11 0z" fill="${color}" stroke="#FFFEF9" stroke-width="1.5"/>
      <circle cx="11" cy="10" r="3.5" fill="#FFFEF9"/>
    </svg>
  </div>`;
}

export function categoryMapIcon(category: StopCategory, active = false) {
  return L.divIcon({
    className: "granola-map-pin",
    html: pinHtml(category, active),
    iconSize: [22, 28],
    iconAnchor: [11, 28],
    popupAnchor: [0, -28],
  });
}

export function pickMapIcon() {
  return L.divIcon({
    className: "granola-map-pin",
    html: `<div style="filter: drop-shadow(0 2px 3px rgba(26,46,34,0.3));">
      <svg width="24" height="30" viewBox="0 0 22 28" xmlns="http://www.w3.org/2000/svg">
        <path d="M11 0C5.5 0 1 4.4 1 9.8c0 6.6 10 18.2 10 18.2S21 16.4 21 9.8C21 4.4 16.5 0 11 0z" fill="#E9B44C" stroke="#1B4332" stroke-width="1.5"/>
        <circle cx="11" cy="10" r="3.5" fill="#1B4332"/>
      </svg>
    </div>`,
    iconSize: [24, 30],
    iconAnchor: [12, 30],
  });
}

export function squiggleRoute(points: [number, number][]): [number, number][] {
  if (points.length < 2) return points;
  const out: [number, number][] = [points[0]];
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    const midLat = (a[0] + b[0]) / 2;
    const midLng = (a[1] + b[1]) / 2;
    const bend = (i % 2 === 0 ? 1 : -1) * 0.004;
    out.push([midLat + bend, midLng - bend * 0.4]);
    out.push(b);
  }
  return out;
}
