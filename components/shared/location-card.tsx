"use client";

import { ArrowUpRight, Clock3, MapPinned, Navigation } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CategoryPill } from "@/components/shared/category-pill";
import { distanceFromUser, estimateDriveMinutes, formatDistance, formatDriveTime } from "@/lib/geo";
import { cn } from "@/lib/utils";
import { useRoadtripStore } from "@/store/roadtrip-store";
import type { Location } from "@/types/trip";

type LocationCardProps = {
  location: Location;
  compact?: boolean;
  showRouteNote?: boolean;
  className?: string;
  actionLabel?: string;
  onOpen?: () => void;
};

export function LocationCard({
  location,
  compact,
  showRouteNote,
  className,
  actionLabel = "Dettagli",
  onOpen
}: LocationCardProps) {
  const userLocation = useRoadtripStore((state) => state.userLocation);
  const selectLocation = useRoadtripStore((state) => state.selectLocation);
  const setActiveTab = useRoadtripStore((state) => state.setActiveTab);
  const distanceKm = distanceFromUser(location, userLocation);
  const driveMinutes = estimateDriveMinutes(distanceKm);

  return (
    <motion.article
      layout
      whileTap={{ scale: 0.985, rotate: compact ? 0 : -0.5 }}
      className={cn(
        "relative overflow-hidden rounded-brutal border-4 border-ink bg-paper shadow-brutal",
        className
      )}
    >
      <div className={cn("border-b-4 border-ink p-4", compact ? "space-y-2" : "space-y-3")}>
        <p className="text-[0.62rem] font-black uppercase tracking-widest">{location.city}</p>
        <h3 className={cn("font-display uppercase leading-none tracking-wide", compact ? "text-3xl" : "text-5xl")}>
          {location.name}
        </h3>
        {location.mustDo ? <CategoryPill category="MUST DO" compact /> : null}
      </div>

      <div className={cn("space-y-3", compact ? "p-3" : "p-4")}>
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {location.category.slice(0, compact ? 2 : 4).map((category) => (
            <CategoryPill key={category} category={category} compact />
          ))}
        </div>

        {!compact ? <p className="text-sm font-bold leading-snug">{location.description}</p> : null}

        <div className="grid grid-cols-2 gap-2 text-[0.72rem] font-black uppercase">
          <div className="rounded-2xl border-3 border-ink bg-yellow p-2">
            <MapPinned className="mb-1 size-4" />
            {formatDistance(distanceKm)}
          </div>
          <div className="rounded-2xl border-3 border-ink bg-yellow p-2">
            <Clock3 className="mb-1 size-4" />
            {formatDriveTime(driveMinutes)}
          </div>
        </div>

        {showRouteNote && location.routeNote ? (
          <p className="rounded-2xl border-3 border-ink bg-yellow p-3 text-xs font-black uppercase leading-tight">
            {location.routeNote}
          </p>
        ) : null}

        <div className="flex gap-2">
          <Button
            className="flex-1"
            size="sm"
            variant="paper"
            onClick={() => {
              if (onOpen) {
                onOpen();
                return;
              }
              selectLocation(location.id);
              setActiveTab("map");
            }}
          >
            {actionLabel}
          </Button>
          <Button asChild size="sm" variant="blue" aria-label={`Apri indicazioni per ${location.name}`}>
            <a href={location.googleMapsUrl} target="_blank" rel="noreferrer">
              <Navigation className="size-4" />
              <ArrowUpRight className="size-4" />
            </a>
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
