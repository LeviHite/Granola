"use client";

import { MapContainer, TileLayer, Marker, Polyline, Popup, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect } from "react";
import type { Stop } from "@/lib/types";
import { categoryMapIcon, pickMapIcon, squiggleRoute } from "@/lib/mapPins";

function PinPicker({ onPick }: { onPick: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(e) {
      onPick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

type MapViewProps = {
  center: [number, number];
  zoom?: number;
  stops?: Stop[];
  activeStopId?: string | null;
  onStopClick?: (stopId: string) => void;
  showRoute?: boolean;
  pickMode?: boolean;
  onPick?: (lat: number, lng: number) => void;
  pickMarker?: { lat: number; lng: number } | null;
  className?: string;
  scrollWheelZoom?: boolean;
};

export default function MapViewInner({
  center,
  zoom = 12,
  stops = [],
  activeStopId,
  onStopClick,
  showRoute = false,
  pickMode = false,
  onPick,
  pickMarker,
  className = "h-48 w-full overflow-hidden rounded-2xl border-2 border-spruce/10 shadow-soft",
  scrollWheelZoom = false,
}: MapViewProps) {
  useEffect(() => {
    delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: unknown })._getIconUrl;
  }, []);

  const route = squiggleRoute(stops.map((s) => [s.lat, s.lng] as [number, number]));

  return (
    <div className={className}>
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={scrollWheelZoom}
        className="z-0 h-full w-full"
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {pickMode && onPick ? <PinPicker onPick={onPick} /> : null}
        {pickMarker ? <Marker position={[pickMarker.lat, pickMarker.lng]} icon={pickMapIcon()} /> : null}
        {stops.map((stop) => (
          <Marker
            key={stop.id}
            position={[stop.lat, stop.lng]}
            icon={categoryMapIcon(stop.category, activeStopId === stop.id)}
            eventHandlers={onStopClick ? { click: () => onStopClick(stop.id) } : undefined}
          >
            <Popup>
              <span className="text-sm font-semibold">{stop.name}</span>
            </Popup>
          </Marker>
        ))}
        {showRoute && route.length > 1 ? (
          <Polyline
            positions={route}
            pathOptions={{
              color: "#E9B44C",
              weight: 4,
              opacity: 0.95,
              dashArray: "10 8",
              lineCap: "round",
              lineJoin: "round",
            }}
          />
        ) : null}
      </MapContainer>
    </div>
  );
}
