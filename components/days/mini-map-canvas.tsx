"use client";

import { useEffect, useRef } from "react";
import maplibregl, { type Map } from "maplibre-gl";
import { getLocationsForDay } from "@/lib/geo";
import { osmStyle } from "@/lib/map-style";
import type { Location } from "@/types/trip";

type MiniMapCanvasProps = {
  location: Location;
  day: number;
};

export function MiniMapCanvas({ location, day }: MiniMapCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<Map | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: osmStyle,
      center: [location.coordinates.lng, location.coordinates.lat],
      zoom: 11,
      interactive: false,
      attributionControl: false
    });

    map.on("load", () => {
      const routeLocations = getLocationsForDay(day);

      routeLocations.forEach((item) => {
        const element = document.createElement("div");
        element.className =
          item.id === location.id
            ? "grid size-12 place-items-center rounded-full border-4 border-ink bg-yellow text-lg shadow-glow"
            : "grid size-8 place-items-center rounded-full border-3 border-ink bg-yellow text-xs font-black shadow-brutal-sm";
        element.textContent = item.mustDo ? "⭐" : `${routeLocations.indexOf(item) + 1}`;
        new maplibregl.Marker({ element, anchor: "center" })
          .setLngLat([item.coordinates.lng, item.coordinates.lat])
          .addTo(map);
      });

      map.flyTo({
        center: [location.coordinates.lng, location.coordinates.lat],
        zoom: 12.3,
        duration: 700,
        essential: true
      });
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [day, location]);

  return <div ref={containerRef} className="h-full w-full" aria-label="Mini day places map" />;
}
