"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { categories } from "@/data/locations";
import { CategoryPill } from "@/components/shared/category-pill";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useRoadtripStore } from "@/store/roadtrip-store";
import type { Category } from "@/types/trip";

const quickFilters: Category[] = [
  "MUST DO",
  "CASTLES",
  "VIEWPOINTS",
  "FOOD",
  "COFFEE",
  "RELAX",
  "HIDDEN GEM",
  "PHOTO SPOT",
  "PARKING"
];

export function FilterBar() {
  const activeFilters = useRoadtripStore((state) => state.activeFilters);
  const toggleFilter = useRoadtripStore((state) => state.toggleFilter);
  const clearFilters = useRoadtripStore((state) => state.clearFilters);

  return (
    <div className="-mx-3 flex min-w-0 items-center gap-2 overflow-x-auto overscroll-x-contain px-3 pb-2 touch-pan-x no-scrollbar">
      <div className="flex shrink-0 items-center gap-1 rounded-full border-3 border-ink bg-yellow px-3 py-2 text-[0.65rem] font-black uppercase shadow-brutal-sm">
        <SlidersHorizontal className="size-4" />
        Filtri
      </div>
      {quickFilters.map((category) => {
        const active = activeFilters.includes(category);
        return (
          <button
            key={category}
            type="button"
            aria-pressed={active}
            onClick={() => toggleFilter(category)}
            className={cn(
              "shrink-0 rounded-full transition active:translate-x-[2px] active:translate-y-[2px]",
              active ? "scale-105" : "opacity-85"
            )}
          >
            <CategoryPill category={category} className={active ? "ring-4 ring-blue" : ""} />
          </button>
        );
      })}
      {activeFilters.length ? (
        <Button size="sm" variant="ink" onClick={clearFilters} className="shrink-0">
          <X className="size-4" />
          Pulisci
        </Button>
      ) : null}
      <span className="sr-only">{categories.length} categorie totali disponibili</span>
    </div>
  );
}
