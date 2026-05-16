"use client";

import Image from "next/image";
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
  actionLabel = "Details",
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
      <div className={cn("relative", compact ? "h-32" : "h-44")}>
        <Image
          src={location.images[0]}
          alt={location.name}
          fill
          sizes={compact ? "60vw" : "100vw"}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent" />
        {location.mustDo ? (
          <div className="absolute left-3 top-3">
            <CategoryPill category="MUST DO" />
          </div>
        ) : null}
        <div className="absolute bottom-3 left-3 right-3 text-white">
          <div>
            <p className="text-[0.62rem] font-black uppercase tracking-widest">{location.city}</p>
            <h3 className="font-display text-3xl uppercase leading-none tracking-wide drop-shadow">
              {location.name}
            </h3>
          </div>
        </div>
      </div>

      <div className={cn("space-y-3", compact ? "p-3" : "p-4")}>
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {location.category.slice(0, compact ? 2 : 4).map((category) => (
            <CategoryPill key={category} category={category} compact />
          ))}
        </div>

        {!compact ? <p className="text-sm font-bold leading-snug">{location.description}</p> : null}

        <div className="grid grid-cols-2 gap-2 text-[0.72rem] font-black uppercase">
          <div className="rounded-2xl border-3 border-ink bg-white p-2">
            <MapPinned className="mb-1 size-4" />
            {formatDistance(distanceKm)}
          </div>
          <div className="rounded-2xl border-3 border-ink bg-white p-2">
            <Clock3 className="mb-1 size-4" />
            {formatDriveTime(driveMinutes)}
          </div>
        </div>

        {showRouteNote && location.routeNote ? (
          <p className="rounded-2xl border-3 border-ink bg-lime p-3 text-xs font-black uppercase leading-tight">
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
          <Button asChild size="sm" variant="blue" aria-label={`Open directions to ${location.name}`}>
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
