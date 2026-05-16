import { locations } from "@/data/locations";
import { distanceFromUser, estimateDriveMinutes } from "@/lib/geo";
import type { Category, Coordinates, Location } from "@/types/trip";

type SuggestionContext = {
  userLocation?: Coordinates;
  dismissedIds: string[];
  now?: Date;
};

export type SmartSuggestion = {
  location: Location;
  score: number;
  reason: string;
  bestMoment: string;
  distanceKm: number;
  driveMinutes: number;
};

const timeCategoryBoosts: Record<string, Category[]> = {
  morning: ["COFFEE", "VIEWPOINTS", "SCENIC"],
  midday: ["FOOD", "CASTLES", "CULTURE", "RELAX"],
  afternoon: ["CASTLES", "HIDDEN GEM", "SCENIC", "PHOTO SPOT"],
  evening: ["VIEWPOINTS", "FOOD", "NIGHTLIFE", "PHOTO SPOT"],
  night: ["NIGHTLIFE", "FOOD", "CITY"]
};

export function getSmartSuggestions(context: SuggestionContext): SmartSuggestion[] {
  const now = context.now ?? new Date();
  const partOfDay = getPartOfDay(now);
  const desiredCategories = timeCategoryBoosts[partOfDay] ?? [];

  return locations
    .filter((location) => !context.dismissedIds.includes(location.id))
    .map((location) => {
      const distanceKm = distanceFromUser(location, context.userLocation);
      const driveMinutes = estimateDriveMinutes(distanceKm);
      const timeBoost = desiredCategories.some((category) => location.category.includes(category))
        ? 14
        : 0;
      const distanceScore = Math.max(0, 26 - driveMinutes * 0.65);
      const mustDoScore = location.mustDo ? 22 : 0;
      const scenicScore = location.scenicValue * 1.25;
      const wonderScore = location.wonderLevel * 1.1;
      const rainFallback =
        partOfDay === "midday" && location.id === "therme-bucuresti" ? 8 : 0;

      const score =
        distanceScore +
        mustDoScore +
        timeBoost +
        scenicScore +
        wonderScore -
        location.touristyLevel * 0.35 +
        rainFallback;

      return {
        location,
        score,
        reason: buildReason(location, partOfDay),
        bestMoment: location.bestTime ?? "When the route has breathing room",
        distanceKm,
        driveMinutes
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 8);
}

export function getPartOfDay(date: Date) {
  const hour = date.getHours();
  if (hour < 6) return "night";
  if (hour < 11) return "morning";
  if (hour < 15) return "midday";
  if (hour < 18) return "afternoon";
  if (hour < 22) return "evening";
  return "night";
}

function buildReason(location: Location, partOfDay: string) {
  if (location.mustDo) {
    return "It is one of the trip's highest-priority stops, with a strong payoff for the time it takes.";
  }

  if (location.category.includes("COFFEE") && partOfDay === "morning") {
    return "Morning energy says: caffeinate first, make better roadtrip decisions after.";
  }

  if (location.category.includes("VIEWPOINTS") && ["afternoon", "evening"].includes(partOfDay)) {
    return "Light should be getting kinder, which makes this a strong photo-and-breathe stop.";
  }

  if (location.id === "therme-bucuresti") {
    return "A weather-proof reset button: warm water, palms, and zero castle-queue drama.";
  }

  if (location.category.includes("HIDDEN GEM")) {
    return "Less obvious, more memorable. This is the kind of stop that makes the trip feel yours.";
  }

  return "A good next move based on distance, timing, and how much wonder it packs per minute.";
}
