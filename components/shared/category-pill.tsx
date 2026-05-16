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
  CASTLES: "bg-pink text-white",
  VIEWPOINTS: "bg-blue text-white",
  FOOD: "bg-orange text-ink",
  COFFEE: "bg-mint text-ink",
  RELAX: "bg-lime text-ink",
  NIGHTLIFE: "bg-ink text-white",
  "HIDDEN GEM": "bg-paper text-ink",
  "PHOTO SPOT": "bg-yellow text-ink",
  PARKING: "bg-white text-ink",
  SCENIC: "bg-lime text-ink",
  CITY: "bg-blue text-white",
  CULTURE: "bg-pink text-white"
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
      {category === "MUST DO" ? "⭐ MUST DO" : category}
    </Badge>
  );
}

export function getCategoryColor(category: Category) {
  return categoryStyles[category] ?? "bg-paper text-ink";
}
