import { dayRoutes } from "@/data/itinerary";
import { locationById, locations } from "@/data/locations";
import type { Category, Coordinates, Location } from "@/types/trip";

export const defaultUserLocation: Coordinates = { lat: 44.4268, lng: 26.1025 };

export function haversineKm(from: Coordinates, to: Coordinates) {
  const radius = 6371;
  const dLat = toRad(to.lat - from.lat);
  const dLng = toRad(to.lng - from.lng);
  const lat1 = toRad(from.lat);
  const lat2 = toRad(to.lat);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLng / 2) * Math.sin(dLng / 2) * Math.cos(lat1) * Math.cos(lat2);

  return 2 * radius * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function estimateDriveMinutes(distanceKm: number) {
  if (distanceKm < 1) return Math.max(3, Math.round(distanceKm * 10));
  if (distanceKm < 8) return Math.round(distanceKm * 5 + 4);
  if (distanceKm < 40) return Math.round(distanceKm * 2.6 + 8);
  return Math.round(distanceKm * 1.25 + 18);
}

export function formatDistance(km: number) {
  if (km < 1) return `${Math.round(km * 1000)} m`;
  if (km < 10) return `${km.toFixed(1)} km`;
  return `${Math.round(km)} km`;
}

export function formatDriveTime(minutes: number) {
  if (minutes < 60) return `${minutes} min in auto`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins ? `${hours}h ${mins}m in auto` : `${hours}h in auto`;
}

export function distanceFromUser(location: Location, userLocation?: Coordinates) {
  return haversineKm(userLocation ?? defaultUserLocation, location.coordinates);
}

export function getLocationsForDay(day: number) {
  const route = dayRoutes.find((item) => item.day === day);
  if (!route) return [];
  return route.stopIds
    .map((id) => locationById.get(id))
    .filter((location): location is Location => Boolean(location));
}

export function getRouteCoordinates(day: number) {
  return getLocationsForDay(day).map((location) => [
    location.coordinates.lng,
    location.coordinates.lat
  ]);
}

export function getVisibleLocations(_day: number, _roadtripMode: boolean, activeFilters: Category[]) {
  const source = locations;
  if (!activeFilters.length) return source;

  return source.filter((location) =>
    activeFilters.some((filter) => {
      if (filter === "MUST DO") return location.mustDo;
      return location.category.includes(filter);
    })
  );
}

export function getNearbyLocations(location: Location) {
  return location.nearby
    .map((id) => locationById.get(id))
    .filter((item): item is Location => Boolean(item));
}

export function sortByDistance(source: Location[], userLocation?: Coordinates) {
  return [...source].sort(
    (a, b) => distanceFromUser(a, userLocation) - distanceFromUser(b, userLocation)
  );
}

export function getRouteProximityScore(location: Location, day: number) {
  const dayLocations = getLocationsForDay(day);
  if (!dayLocations.length) return 0;

  const minKm = Math.min(
    ...dayLocations.map((dayLocation) =>
      haversineKm(location.coordinates, dayLocation.coordinates)
    )
  );

  return Math.max(0, 10 - minKm / 8);
}

function toRad(value: number) {
  return (value * Math.PI) / 180;
}
