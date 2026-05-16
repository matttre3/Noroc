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
        bestMoment: location.bestTime ?? "Quando il percorso lascia un po' di respiro",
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
    return "È una delle tappe più importanti del viaggio: alto ritorno per il tempo che richiede.";
  }

  if (location.category.includes("COFFEE") && partOfDay === "morning") {
    return "Energia da mattina: prima caffeina, poi decisioni migliori per la strada.";
  }

  if (location.category.includes("VIEWPOINTS") && ["afternoon", "evening"].includes(partOfDay)) {
    return "La luce dovrebbe diventare più morbida: ottimo momento per foto e respiro.";
  }

  if (location.id === "therme-bucuresti") {
    return "Pulsante reset anti-meteo: acqua calda, palme e zero code da castello.";
  }

  if (location.category.includes("HIDDEN GEM")) {
    return "Meno ovvio, più memorabile: il tipo di stop che fa sembrare il viaggio vostro.";
  }

  return "Una buona prossima mossa per distanza, orario e meraviglia per minuto.";
}
