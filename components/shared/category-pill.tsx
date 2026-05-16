"use client";

import type React from "react";
import {
  Camera,
  Castle,
  Coffee,
  Eye,
  Gem,
  Landmark,
  MapPin,
  Martini,
  Mountain,
  ParkingCircle,
  Sandwich,
  Sparkles,
  Star,
  Trees
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Category } from "@/types/trip";

const categoryStyles: Record<Category, string> = {
  "MUST DO": "bg-yellow text-ink shadow-glow",
  CASTLES: "bg-red text-yellow",
  VIEWPOINTS: "bg-blue text-yellow",
  FOOD: "bg-red text-yellow",
  COFFEE: "bg-blue text-yellow",
  RELAX: "bg-yellow text-ink",
  NIGHTLIFE: "bg-ink text-yellow",
  "HIDDEN GEM": "bg-paper text-ink",
  "PHOTO SPOT": "bg-yellow text-ink",
  PARKING: "bg-yellow text-ink",
  SCENIC: "bg-yellow text-ink",
  CITY: "bg-blue text-yellow",
  CULTURE: "bg-red text-yellow"
};

const categoryLabels: Record<Category, string> = {
  "MUST DO": "⭐ Da non perdere",
  CASTLES: "Castelli",
  VIEWPOINTS: "Belvedere",
  FOOD: "Cibo",
  COFFEE: "Caffè",
  RELAX: "Relax",
  NIGHTLIFE: "Sera",
  "HIDDEN GEM": "Chicca",
  "PHOTO SPOT": "Foto",
  PARKING: "Parcheggio",
  SCENIC: "Scenico",
  CITY: "Città",
  CULTURE: "Cultura"
};

const icons: Record<Category, React.ComponentType<{ className?: string }>> = {
  "MUST DO": Star,
  CASTLES: Castle,
  VIEWPOINTS: Eye,
  FOOD: Sandwich,
  COFFEE: Coffee,
  RELAX: Trees,
  NIGHTLIFE: Martini,
  "HIDDEN GEM": Gem,
  "PHOTO SPOT": Camera,
  PARKING: ParkingCircle,
  SCENIC: Mountain,
  CITY: MapPin,
  CULTURE: Landmark
};

type CategoryPillProps = {
  category: Category;
  className?: string;
  compact?: boolean;
};

export function CategoryPill({ category, className, compact }: CategoryPillProps) {
  const Icon = icons[category] ?? Sparkles;

  return (
    <Badge
      className={cn(categoryStyles[category], compact && "px-2 py-0.5 text-[0.58rem]", className)}
    >
      <Icon className={compact ? "size-3" : "size-3.5"} />
      {categoryLabels[category]}
    </Badge>
  );
}

export function getCategoryColor(category: Category) {
  return categoryStyles[category] ?? "bg-paper text-ink";
}
