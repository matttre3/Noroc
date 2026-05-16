"use client";

import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import maplibregl, { type GeoJSONSource, type LngLatBoundsLike, type Map } from "maplibre-gl";
import { locations } from "@/data/locations";
import { getCategoryColor } from "@/components/shared/category-pill";
import { defaultUserLocation, getVisibleLocations } from "@/lib/geo";
import { osmStyle } from "@/lib/map-style";
import { useRoadtripStore } from "@/store/roadtrip-store";
import type { Location } from "@/types/trip";

const markerBase =
  "inline-flex cursor-pointer items-center justify-center rounded-full border-4 border-ink px-3 py-2 text-[0.64rem] font-black uppercase shadow-brutal-sm transition hover:scale-105 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none";

const LABEL_ZOOM = 14.4;

export function MapCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<Map | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);
  const userMarkerRef = useRef<maplibregl.Marker | null>(null);
  const activeFilters = useRoadtripStore((state) => state.activeFilters);
  const selectedLocationId = useRoadtripStore((state) => state.selectedLocationId);
  const userLocation = useRoadtripStore((state) => state.userLocation);
  const selectLocation = useRoadtripStore((state) => state.selectLocation);

  const visibleLocations = useMemo(
    () => getVisibleLocations(0, false, activeFilters),
    [activeFilters]
  );

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: osmStyle,
      center: [25.6, 45.2],
      zoom: 6.4,
      attributionControl: {
        compact: true
      }
    });

    map.addControl(
      new maplibregl.NavigationControl({
        visualizePitch: true
      }),
      "top-right"
    );

    map.on("load", () => {
      addTripLayers(map);
      updateGeoJsonSources(map, visibleLocations);
      fitAllLocations(map);
    });
    map.on("zoom", () => updateMarkerDensity(map, markersRef));

    mapRef.current = map;

    return () => {
      markersRef.current.forEach((marker) => marker.remove());
      userMarkerRef.current?.remove();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const update = () => {
      updateGeoJsonSources(map, visibleLocations);
      renderHtmlMarkers(map, markersRef, visibleLocations, selectedLocationId, selectLocation);
    };

    if (map.isStyleLoaded()) update();
    else map.once("load", update);
  }, [selectLocation, selectedLocationId, visibleLocations]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (map.isStyleLoaded()) {
      updateGeoJsonSources(map, visibleLocations);
    } else {
      map.once("load", () => updateGeoJsonSources(map, visibleLocations));
    }
  }, [visibleLocations]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    updateUserMarker(map, userMarkerRef, userLocation ?? defaultUserLocation);
  }, [userLocation]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selectedLocationId) return;

    const location = visibleLocations.find((item) => item.id === selectedLocationId);
    if (!location) return;

    map.flyTo({
      center: [location.coordinates.lng, location.coordinates.lat],
      zoom: 13.5,
      speed: 0.9,
      curve: 1.35,
      offset: [0, -90],
      essential: true
    });
  }, [selectedLocationId, visibleLocations]);

  return (
    <div className="absolute inset-0">
      <div ref={containerRef} className="h-full w-full" aria-label="Mappa del roadtrip in Romania" />
    </div>
  );
}

function addTripLayers(map: Map) {
  if (!map.getSource("trip-locations")) {
    map.addSource("trip-locations", {
      type: "geojson",
      data: emptyCollection(),
      cluster: true,
      clusterRadius: 48,
      clusterMaxZoom: 12
    });

    map.addLayer({
      id: "clusters",
      type: "circle",
      source: "trip-locations",
      filter: ["has", "point_count"],
      paint: {
        "circle-color": "#FCD116",
        "circle-radius": ["step", ["get", "point_count"], 22, 5, 28, 12, 34],
        "circle-stroke-color": "#002B7F",
        "circle-stroke-width": 4
      }
    });

    map.addLayer({
      id: "cluster-count",
      type: "symbol",
      source: "trip-locations",
      filter: ["has", "point_count"],
      layout: {
        "text-field": ["get", "point_count_abbreviated"],
        "text-size": 14
      },
      paint: {
        "text-color": "#002B7F"
      }
    });

    map.addLayer({
      id: "unclustered-point",
      type: "circle",
      source: "trip-locations",
      filter: ["!", ["has", "point_count"]],
      paint: {
        "circle-color": ["case", ["get", "mustDo"], "#FCD116", "#002B7F"],
        "circle-radius": ["case", ["get", "mustDo"], 11, 7],
        "circle-stroke-color": "#002B7F",
        "circle-stroke-width": 3
      }
    });

    map.on("click", "clusters", (event) => {
      const features = map.queryRenderedFeatures(event.point, { layers: ["clusters"] });
      const clusterId = features[0]?.properties?.cluster_id;
      const source = map.getSource("trip-locations") as GeoJSONSource | undefined;
      if (clusterId === undefined || !source) return;

      source.getClusterExpansionZoom(Number(clusterId)).then((zoom) => {
        const geometry = features[0]?.geometry;
        if (!geometry || geometry.type !== "Point") return;
        map.easeTo({
          center: geometry.coordinates as [number, number],
          zoom,
          duration: 650
        });
      });
    });

    map.on("click", "unclustered-point", (event) => {
      const id = event.features?.[0]?.properties?.id;
      if (typeof id === "string") useRoadtripStore.getState().selectLocation(id);
    });

    map.on("mouseenter", "clusters", () => {
      map.getCanvas().style.cursor = "pointer";
    });
    map.on("mouseleave", "clusters", () => {
      map.getCanvas().style.cursor = "";
    });
  }

}

function updateGeoJsonSources(map: Map, visibleLocations: Location[]) {
  const source = map.getSource("trip-locations") as GeoJSONSource | undefined;
  if (source) source.setData(toFeatureCollection(visibleLocations));
}

function renderHtmlMarkers(
  map: Map,
  markersRef: MutableRefObject<maplibregl.Marker[]>,
  visibleLocations: Location[],
  selectedLocationId: string | undefined,
  selectLocation: (id?: string) => void
) {
  markersRefCleanup(markersRef);

  visibleLocations.forEach((location) => {
    const element = document.createElement("button");
    const firstCategory = location.mustDo ? "MUST DO" : location.category[0] ?? "SCENIC";
    element.type = "button";
    element.setAttribute("aria-label", `Apri ${location.name}`);
    element.dataset.mustDo = String(location.mustDo);
    element.dataset.selected = String(selectedLocationId === location.id);
    element.className = [
      markerBase,
      getCategoryColor(firstCategory),
      "map-place-marker min-w-11 max-w-[9rem]",
      location.mustDo ? "must-do-marker" : "",
      selectedLocationId === location.id ? "ring-4 ring-pink scale-110" : ""
    ].join(" ");
    element.innerHTML = `
      <span data-marker-icon class="block leading-none">${location.mustDo ? "★" : escapeHtml(shortLabel(location))}</span>
      <span data-marker-label class="hidden max-w-[7.5rem] truncate text-[0.62rem] leading-none">
        ${escapeHtml(location.mustDo ? `DA NON PERDERE · ${location.name}` : location.name)}
      </span>
    `;
    element.addEventListener("click", () => selectLocation(location.id));

    const marker = new maplibregl.Marker({
      element,
      anchor: "bottom"
    })
      .setLngLat([location.coordinates.lng, location.coordinates.lat])
      .addTo(map);

    markersRef.current.push(marker);
  });

  updateMarkerDensity(map, markersRef);
}

function updateUserMarker(
  map: Map,
  userMarkerRef: MutableRefObject<maplibregl.Marker | null>,
  coordinates: { lat: number; lng: number }
) {
  userMarkerRef.current?.remove();
  const element = document.createElement("div");
  element.className =
    "grid size-8 place-items-center rounded-full border-4 border-yellow bg-blue shadow-[0_0_0_4px_#002B7F,0_0_26px_rgba(206,17,38,0.75)]";
  element.innerHTML = `<span class="size-2 rounded-full bg-yellow"></span>`;
  userMarkerRef.current = new maplibregl.Marker({ element })
    .setLngLat([coordinates.lng, coordinates.lat])
    .addTo(map);
}

function fitAllLocations(map: Map) {
  const coordinates = locations.map((location) => [
    location.coordinates.lng,
    location.coordinates.lat
  ]);
  if (!coordinates.length) return;

  const bounds = coordinates.reduce((current, coordinate) => {
    return current.extend(coordinate as [number, number]);
  }, new maplibregl.LngLatBounds(coordinates[0] as [number, number], coordinates[0] as [number, number]));

  map.fitBounds(bounds as LngLatBoundsLike, {
    padding: { top: 138, right: 52, bottom: 290, left: 52 },
    duration: 900,
    essential: true
  });
}

function toFeatureCollection(visibleLocations: Location[]) {
  return {
    type: "FeatureCollection" as const,
    features: visibleLocations.map((location) => ({
      type: "Feature" as const,
      geometry: {
        type: "Point" as const,
        coordinates: [location.coordinates.lng, location.coordinates.lat]
      },
      properties: {
        id: location.id,
        name: location.name,
        mustDo: location.mustDo
      }
    }))
  };
}

function emptyCollection() {
  return {
    type: "FeatureCollection" as const,
    features: []
  };
}

function shortLabel(location: Location) {
  if (location.category.includes("PARKING")) return "P";
  if (location.category.includes("COFFEE")) return "☕";
  if (location.category.includes("FOOD")) return "FOOD";
  if (location.category.includes("VIEWPOINTS")) return "VIEW";
  if (location.category.includes("CASTLES")) return "CASTLE";
  return location.category[0]?.split(" ")[0] ?? "GO";
}

function updateMarkerDensity(map: Map, markersRef: MutableRefObject<maplibregl.Marker[]>) {
  const showLabels = map.getZoom() >= LABEL_ZOOM;

  markersRef.current.forEach((marker) => {
    const element = marker.getElement();
    const expanded = showLabels;
    const label = element.querySelector<HTMLElement>("[data-marker-label]");

    label?.classList.toggle("hidden", !expanded);
    label?.classList.toggle("block", expanded);
    element.classList.toggle("gap-1", expanded);
    element.classList.toggle("min-w-[8.4rem]", expanded && element.dataset.mustDo === "true");
    element.classList.toggle("min-w-11", !expanded);
    element.classList.toggle("px-2", !expanded);
  });
}

function escapeHtml(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;")
    .replaceAll("'", "&#039;");
}

function markersRefCleanup(ref: MutableRefObject<maplibregl.Marker[]>) {
  ref.current.forEach((marker) => marker.remove());
  ref.current = [];
}
