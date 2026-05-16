"use client";

import dynamic from "next/dynamic";
import { LocateFixed, MapPinned } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { FilterBar } from "@/components/map/filter-bar";
import { LocationDrawer } from "@/components/map/location-drawer";
import { cn } from "@/lib/utils";
import { useRoadtripStore } from "@/store/roadtrip-store";

const DynamicMapCanvas = dynamic(
  () => import("@/components/map/map-canvas").then((mod) => mod.MapCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="absolute inset-0 grid place-items-center bg-blue">
        <div className="rounded-brutal border-4 border-ink bg-yellow p-5 text-center shadow-brutal">
          <p className="font-display text-5xl uppercase leading-none">Carico mappa</p>
          <p className="text-xs font-black uppercase">Sto caricando le tile OpenStreetMap</p>
        </div>
      </div>
    )
  }
);

export function MapScreen() {
  const userLocation = useRoadtripStore((state) => state.userLocation);
  const selectedLocationId = useRoadtripStore((state) => state.selectedLocationId);

  return (
    <section className="relative h-[100dvh] overflow-hidden bg-blue">
      <DynamicMapCanvas />

      <div className="pointer-events-none fixed inset-x-0 top-0 z-30 mx-auto max-w-3xl px-3 safe-pt">
        <motion.div
          initial={{ y: -28, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="pointer-events-auto space-y-3"
        >
          <div className="rounded-brutal border-4 border-ink bg-paper p-3 shadow-brutal">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="flex items-center gap-1 text-[0.68rem] font-black uppercase tracking-widest">
                  <MapPinned className="size-4" />
                  Luoghi del roadtrip in Romania
                </p>
                <h1 className="font-display text-5xl uppercase leading-none tracking-wide">
                  Mappa
                </h1>
              </div>
              <div
                className={cn(
                  "rounded-full border-3 border-ink px-3 py-2 text-right text-[0.62rem] font-black uppercase shadow-brutal-sm",
                  userLocation ? "bg-yellow" : "bg-yellow"
                )}
              >
                <LocateFixed className="ml-auto size-4" />
                {userLocation ? "GPS pronto" : "GPS simulato"}
              </div>
            </div>
          </div>

          <FilterBar />
        </motion.div>
      </div>

      <AnimatePresence>{selectedLocationId ? <LocationDrawer /> : null}</AnimatePresence>
    </section>
  );
}
