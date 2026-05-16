"use client";

import dynamic from "next/dynamic";
import { Navigation, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CategoryPill } from "@/components/shared/category-pill";
import { LocationCard } from "@/components/shared/location-card";
import { locationById } from "@/data/locations";
import { getNearbyLocations } from "@/lib/geo";
import { useRoadtripStore } from "@/store/roadtrip-store";

const DynamicMiniMapCanvas = dynamic(
  () => import("@/components/days/mini-map-canvas").then((mod) => mod.MiniMapCanvas),
  { ssr: false }
);

export function MiniMapModal() {
  const miniMapLocationId = useRoadtripStore((state) => state.miniMapLocationId);
  const setMiniMapLocation = useRoadtripStore((state) => state.setMiniMapLocation);
  const selectLocation = useRoadtripStore((state) => state.selectLocation);
  const setActiveTab = useRoadtripStore((state) => state.setActiveTab);
  const selectedDay = useRoadtripStore((state) => state.selectedDay);
  const location = miniMapLocationId ? locationById.get(miniMapLocationId) : undefined;

  return (
    <AnimatePresence>
      {location ? (
        <motion.div
          className="fixed inset-0 z-[65] flex items-end justify-center bg-ink/55 p-3 pb-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Mini mappa di ${location.name}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="max-h-[90dvh] w-full max-w-2xl overflow-hidden rounded-brutal-lg border-4 border-ink bg-paper shadow-brutal-lg"
            initial={{ y: 120, rotate: -1.5 }}
            animate={{ y: 0, rotate: 0 }}
            exit={{ y: 120, rotate: 1.5 }}
            transition={{ type: "spring", stiffness: 260, damping: 27 }}
          >
            <div className="flex items-center justify-between border-b-4 border-ink bg-yellow p-3">
              <div>
                <p className="text-[0.65rem] font-black uppercase tracking-widest">
                  Anteprima percorso · Giorno {selectedDay}
                </p>
                <h2 className="font-display text-4xl uppercase leading-none tracking-wide">
                  {location.name}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Chiudi mini mappa"
                onClick={() => setMiniMapLocation(undefined)}
                className="grid size-11 place-items-center rounded-full border-3 border-ink bg-yellow shadow-brutal-sm"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="grid max-h-[78dvh] gap-3 overflow-y-auto p-3 pb-6 md:grid-cols-[1.1fr_0.9fr]">
              <div className="h-72 overflow-hidden rounded-brutal border-4 border-ink bg-blue">
                <DynamicMiniMapCanvas location={location} day={selectedDay} />
              </div>
              <div className="space-y-3">
                <div className="rounded-brutal border-4 border-ink bg-blue p-4 text-yellow">
                  <p className="text-[0.65rem] font-black uppercase tracking-widest">{location.city}</p>
                  <h3 className="font-display text-4xl uppercase leading-none tracking-wide">
                    {location.name}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {location.mustDo ? <CategoryPill category="MUST DO" /> : null}
                  {location.category.slice(0, 3).map((category) => (
                    <CategoryPill key={category} category={category} compact />
                  ))}
                </div>
                <p className="text-sm font-bold leading-snug">{location.routeNote ?? location.description}</p>
                <Button asChild className="w-full" variant="blue" size="lg">
                  <a href={location.googleMapsUrl} target="_blank" rel="noreferrer">
                    <Navigation className="size-5" />
                    Indicazioni
                  </a>
                </Button>
                <Button
                  className="w-full"
                  variant="paper"
                  size="lg"
                  onClick={() => {
                    selectLocation(location.id);
                    setActiveTab("map");
                    setMiniMapLocation(undefined);
                  }}
                >
                  Apri scheda sulla mappa
                </Button>
              </div>

              <div className="md:col-span-2">
                <p className="mb-2 text-[0.7rem] font-black uppercase tracking-widest">
                  Vicino a questa tappa
                </p>
                <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                  {getNearbyLocations(location).map((nearbyLocation) => (
                    <div key={nearbyLocation.id} className="w-60 shrink-0">
                      <LocationCard location={nearbyLocation} compact actionLabel="Apri" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
