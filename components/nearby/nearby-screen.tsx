"use client";

import { useMemo, useState } from "react";
import { Compass, LocateFixed, Mountain, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { LocationCard } from "@/components/shared/location-card";
import { CategoryPill } from "@/components/shared/category-pill";
import { Button } from "@/components/ui/button";
import { locations } from "@/data/locations";
import {
  defaultUserLocation,
  distanceFromUser,
  estimateDriveMinutes,
  haversineKm
} from "@/lib/geo";
import { cn } from "@/lib/utils";
import { useRoadtripStore } from "@/store/roadtrip-store";
import type { Category, Coordinates, Location } from "@/types/trip";

const filters: Category[] = [
  "SCENIC",
  "FOOD",
  "COFFEE",
  "HIDDEN GEM",
  "MUST DO",
  "PHOTO SPOT",
  "PARKING",
  "RELAX"
];

const groups = [
  { label: "Under 5 min", max: 5 },
  { label: "Under 15 min", max: 15 },
  { label: "Under 30 min", max: 30 }
];

export function NearbyScreen() {
  const [activeFilter, setActiveFilter] = useState<Category | "ALL">("ALL");
  const userLocation = useRoadtripStore((state) => state.userLocation);

  const { anchor, previewMode } = useNearbyAnchor(userLocation);

  const ranked = useMemo(() => {
    return locations
      .filter((location) => {
        if (activeFilter === "ALL") return true;
        if (activeFilter === "MUST DO") return location.mustDo;
        return location.category.includes(activeFilter);
      })
      .map((location) => {
        const distanceKm = haversineKm(anchor, location.coordinates);
        const driveMinutes = estimateDriveMinutes(distanceKm);

        return {
          location,
          distanceKm,
          driveMinutes,
          score:
            driveMinutes -
            (location.mustDo ? 6 : 0) -
            location.scenicValue * 0.45
        };
      })
      .sort((a, b) => a.score - b.score);
  }, [activeFilter, anchor]);

  const scenicDetours = ranked
    .filter(({ location }) => location.category.includes("SCENIC") || location.category.includes("HIDDEN GEM"))
    .slice(0, 5);

  return (
    <section className="min-h-[100dvh] px-4 pb-32 safe-pt">
      <div className="mx-auto max-w-3xl space-y-5">
        <header className="rounded-brutal-lg border-4 border-ink bg-yellow p-4 shadow-brutal-lg">
          <p className="flex items-center gap-2 text-[0.7rem] font-black uppercase tracking-widest">
            <LocateFixed className="size-4" />
            GPS-powered explorer
          </p>
          <h1 className="font-display text-6xl uppercase leading-none tracking-wide">
            Nearby
          </h1>
          <p className="mt-2 text-sm font-bold leading-snug">
            Sorted by drive-time from your GPS anchor, with a bias toward must-do and scenic stops.
          </p>
        </header>

        <div className="rounded-brutal border-4 border-ink bg-paper p-4 shadow-brutal">
          <div className="flex items-center gap-3">
            <div className="grid size-12 place-items-center rounded-full border-3 border-ink bg-blue text-white">
              <Compass className="size-6" />
            </div>
            <div>
              <p className="text-[0.68rem] font-black uppercase tracking-widest">
                {previewMode ? "Trip preview anchor" : "Live GPS anchor"}
              </p>
              <p className="text-sm font-black uppercase leading-tight">
                Places around your current position
              </p>
            </div>
          </div>
          {previewMode ? (
            <p className="mt-3 rounded-2xl border-3 border-ink bg-lime p-3 text-xs font-black uppercase leading-tight">
              You look far from Romania, so nearby is using Bucharest as a preview anchor.
            </p>
          ) : null}
        </div>

        <div className="-mx-4 flex gap-2 overflow-x-auto overscroll-x-contain px-4 pb-2 touch-pan-x no-scrollbar">
          <Button
            size="sm"
            variant={activeFilter === "ALL" ? "blue" : "paper"}
            onClick={() => setActiveFilter("ALL")}
            className="shrink-0"
          >
            All
          </Button>
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={cn("shrink-0", activeFilter === filter && "scale-105")}
            >
              <CategoryPill
                category={filter}
                className={activeFilter === filter ? "ring-4 ring-blue" : ""}
              />
            </button>
          ))}
        </div>

        <div className="space-y-5">
          {groups.map((group) => {
            const items = ranked
              .filter((item) => item.driveMinutes <= group.max)
              .slice(0, 6);

            return (
              <NearbyGroup
                key={group.label}
                label={group.label}
                items={items.map((item) => item.location)}
                emptyText={`Nothing ${group.label.toLowerCase()} from this anchor. The road is being honest.`}
              />
            );
          })}
        </div>

        <section className="space-y-3">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="flex items-center gap-2 text-[0.7rem] font-black uppercase tracking-widest">
                <Mountain className="size-4" />
                Scenic nearby
              </p>
              <h2 className="font-display text-5xl uppercase leading-none tracking-wide">
                Good picks
              </h2>
            </div>
            <Sparkles className="size-9 rotate-12 text-pink" />
          </div>
          <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
            {scenicDetours.map(({ location }) => (
              <div key={location.id} className="w-72 shrink-0">
                <LocationCard location={location} compact showRouteNote actionLabel="Map" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}

function NearbyGroup({
  label,
  items,
  emptyText
}: {
  label: string;
  items: Location[];
  emptyText: string;
}) {
  return (
    <section className="space-y-3">
      <div>
        <p className="text-[0.7rem] font-black uppercase tracking-widest">Distance group</p>
        <h2 className="font-display text-5xl uppercase leading-none tracking-wide">{label}</h2>
      </div>
      {items.length ? (
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((location, index) => (
            <motion.div
              key={location.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
            >
              <LocationCard location={location} compact={index > 1} showRouteNote actionLabel="Map" />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="rounded-brutal border-4 border-ink bg-white p-4 text-sm font-black uppercase shadow-brutal">
          {emptyText}
        </div>
      )}
    </section>
  );
}

function useNearbyAnchor(userLocation: Coordinates | undefined) {
  return useMemo(() => {
    const live = userLocation ?? defaultUserLocation;
    const nearestRomaniaKm = Math.min(...locations.map((location) => distanceFromUser(location, live)));

    if (nearestRomaniaKm > 120) {
      return { anchor: defaultUserLocation, previewMode: true };
    }

    return { anchor: live, previewMode: false };
  }, [userLocation]);
}
