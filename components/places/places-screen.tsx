"use client";

import { useMemo, useState } from "react";
import { Filter, Search, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CategoryPill } from "@/components/shared/category-pill";
import { LocationCard } from "@/components/shared/location-card";
import { locations } from "@/data/locations";
import { distanceFromUser } from "@/lib/geo";
import { cn } from "@/lib/utils";
import { useRoadtripStore } from "@/store/roadtrip-store";
import type { Category, Location } from "@/types/trip";

const placeFilters: (Category | "CHEAP")[] = [
  "MUST DO",
  "CASTLES",
  "SCENIC",
  "HIDDEN GEM",
  "FOOD",
  "CHEAP",
  "RELAX",
  "NIGHTLIFE",
  "PHOTO SPOT"
];

type SortMode = "best" | "wonder" | "distance" | "cheap";

export function PlacesScreen() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<Category | "CHEAP" | "ALL">("ALL");
  const [sortMode, setSortMode] = useState<SortMode>("best");
  const userLocation = useRoadtripStore((state) => state.userLocation);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return locations
      .filter((location) => {
        const matchesQuery =
          !normalized ||
          location.name.toLowerCase().includes(normalized) ||
          location.city.toLowerCase().includes(normalized) ||
          location.description.toLowerCase().includes(normalized) ||
          location.category.join(" ").toLowerCase().includes(normalized);

        const matchesFilter =
          activeFilter === "ALL" ||
          (activeFilter === "MUST DO" && location.mustDo) ||
          (activeFilter === "CHEAP" && location.estimatedCost.max <= 12) ||
          (activeFilter !== "CHEAP" &&
            activeFilter !== "MUST DO" &&
            location.category.includes(activeFilter));

        return matchesQuery && matchesFilter;
      })
      .sort((a, b) => sortLocations(a, b, sortMode, userLocation));
  }, [activeFilter, query, sortMode, userLocation]);

  return (
    <section className="min-h-[100dvh] px-4 pb-32 safe-pt">
      <div className="mx-auto max-w-5xl space-y-5">
        <header className="flag-gradient relative overflow-hidden rounded-brutal-lg border-4 border-ink p-4 text-white shadow-brutal-lg">
          <div className="absolute -right-10 -top-10 size-32 rounded-full border-4 border-ink bg-yellow" />
          <div className="absolute -bottom-10 right-12 size-24 rotate-12 rounded-brutal border-4 border-ink bg-red" />
          <p className="relative flex items-center gap-2 text-[0.7rem] font-black uppercase tracking-widest">
            <Sparkles className="size-4" />
            Esplora luoghi
          </p>
          <h1 className="relative font-display text-6xl uppercase leading-none tracking-wide">
            Posti
          </h1>
          <p className="relative mt-2 max-w-xl text-sm font-bold leading-snug">
            Cerca in tutto il viaggio come in un mazzo di carte curate: niente turismo infinito, solo posti utili per il roadtrip.
          </p>
        </header>

        <div className="sticky top-3 z-30 space-y-3 rounded-brutal border-4 border-ink bg-paper p-3 shadow-brutal">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cerca castelli, caffè, viste..."
              className="pl-12"
              aria-label="Cerca posti"
            />
          </div>

          <div className="-mx-3 flex gap-2 overflow-x-auto overscroll-x-contain px-3 pb-1 touch-pan-x no-scrollbar">
            <Button
              size="sm"
              variant={activeFilter === "ALL" ? "blue" : "paper"}
              onClick={() => setActiveFilter("ALL")}
              className="shrink-0"
            >
              <Filter className="size-4" />
              Tutto
            </Button>
            {placeFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className="shrink-0"
              >
                {filter === "CHEAP" ? (
                  <span
                    className={cn(
                      "inline-flex rounded-full border-3 border-ink bg-yellow px-3 py-1 text-[0.68rem] font-black uppercase shadow-brutal-sm",
                      activeFilter === filter && "ring-4 ring-blue"
                    )}
                  >
                    Economico
                  </span>
                ) : (
                  <CategoryPill
                    category={filter}
                    className={activeFilter === filter ? "ring-4 ring-blue" : ""}
                  />
                )}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-4 gap-1">
            {(
              [
                ["best", "Top"],
                ["wonder", "Wow"],
                ["distance", "Vicino"],
                ["cheap", "Prezzo"]
              ] as const
            ).map(([mode, label]) => (
              <button
                key={mode}
                type="button"
                onClick={() => setSortMode(mode)}
                className={cn(
                  "rounded-full border-3 border-ink px-2 py-2 text-[0.62rem] font-black uppercase shadow-brutal-sm",
                  sortMode === mode ? "bg-yellow" : "bg-white"
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-[0.7rem] font-black uppercase tracking-widest">
              {filtered.length} schede curate
            </p>
            <h2 className="font-display text-5xl uppercase leading-none tracking-wide">
              Mazzo viaggio
            </h2>
          </div>
          <div className="rounded-full border-3 border-ink bg-yellow px-4 py-2 text-xs font-black uppercase shadow-brutal-sm">
            Ordine: {sortLabel(sortMode)}
          </div>
        </div>

        {filtered.length ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((location, index) => (
              <motion.div
                key={location.id}
                initial={{ opacity: 0, y: 20, rotate: index % 2 ? 1.2 : -1.2 }}
                animate={{ opacity: 1, y: 0, rotate: index % 2 ? 0.4 : -0.4 }}
                transition={{ type: "spring", stiffness: 260, damping: 28, delay: index * 0.025 }}
                className="md:[&:nth-child(3n+2)]:translate-y-4"
              >
                <LocationCard location={location} actionLabel="Mappa" />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="rounded-brutal border-4 border-ink bg-white p-5 text-lg font-black uppercase shadow-brutal">
            Nessuna scheda per questo filtro. Il mazzo è curato, non infinito.
          </div>
        )}
      </div>
    </section>
  );
}

function sortLabel(sortMode: SortMode) {
  if (sortMode === "wonder") return "wow";
  if (sortMode === "distance") return "vicino";
  if (sortMode === "cheap") return "prezzo";
  return "top";
}

function sortLocations(
  a: Location,
  b: Location,
  sortMode: SortMode,
  userLocation: { lat: number; lng: number } | undefined
) {
  if (sortMode === "wonder") return b.wonderLevel - a.wonderLevel;
  if (sortMode === "distance") return distanceFromUser(a, userLocation) - distanceFromUser(b, userLocation);
  if (sortMode === "cheap") return a.estimatedCost.max - b.estimatedCost.max;
  return Number(b.mustDo) - Number(a.mustDo) || b.wonderLevel - a.wonderLevel || b.fameLevel - a.fameLevel;
}
