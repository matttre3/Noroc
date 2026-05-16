export type Category =
  | "MUST DO"
  | "CASTLES"
  | "VIEWPOINTS"
  | "FOOD"
  | "COFFEE"
  | "RELAX"
  | "NIGHTLIFE"
  | "HIDDEN GEM"
  | "PHOTO SPOT"
  | "PARKING"
  | "SCENIC"
  | "CITY"
  | "CULTURE";

export type Coordinates = {
  lat: number;
  lng: number;
};

export type Location = {
  id: string;
  name: string;
  city: string;
  day: number;
  category: Category[];
  coordinates: Coordinates;
  description: string;
  mustDo: boolean;
  fameLevel: number;
  wonderLevel: number;
  touristyLevel: number;
  estimatedCost: {
    min: number;
    max: number;
    currency: "EUR";
  };
  estimatedVisitTime: string;
  tips: string[];
  nearby: string[];
  googleMapsUrl: string;
  website?: string;
  images: string[];
  bestTime?: string;
  parkingInfo?: string;
  routeNote?: string;
  scenicValue: number;
};

export type DayRoute = {
  day: number;
  title: string;
  route: string;
  color: string;
  summary: string;
  eta: string;
  driveTime: string;
  distanceKm: number;
  stopIds: string[];
  heroImage: string;
  notes: string[];
};

export type InfoSection = {
  title: string;
  accent: string;
  items: {
    label: string;
    value: string;
    href?: string;
    note?: string;
  }[];
};

export type NearbyGroup = {
  label: string;
  maxMinutes: number;
};
