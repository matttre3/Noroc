"use client";

import Image from "next/image";
import { ArrowRight, Navigation, RotateCcw, Sparkles, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CategoryPill } from "@/components/shared/category-pill";
import { getSmartSuggestions } from "@/lib/suggestions";
import { formatDistance, formatDriveTime } from "@/lib/geo";
import { useRoadtripStore } from "@/store/roadtrip-store";

export function SuggestionStack() {
  const open = useRoadtripStore((state) => state.suggestionOpen);
  const setOpen = useRoadtripStore((state) => state.setSuggestionOpen);
  const userLocation = useRoadtripStore((state) => state.userLocation);
  const dismissedIds = useRoadtripStore((state) => state.dismissedSuggestionIds);
  const dismissSuggestion = useRoadtripStore((state) => state.dismissSuggestion);
  const resetSuggestions = useRoadtripStore((state) => state.resetSuggestions);
  const selectLocation = useRoadtripStore((state) => state.selectLocation);
  const setActiveTab = useRoadtripStore((state) => state.setActiveTab);

  const suggestions = getSmartSuggestions({
    userLocation,
    dismissedIds
  });
  const active = suggestions[0];

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/45 p-3 pb-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Smart roadtrip suggestion"
        >
          <motion.div
            className="relative w-full max-w-md"
            initial={{ y: 120, rotate: 2, scale: 0.92 }}
            animate={{ y: 0, rotate: 0, scale: 1 }}
            exit={{ y: 120, rotate: -2, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
          >
            <div className="absolute -top-5 left-5 z-0 h-20 w-[84%] rotate-[-4deg] rounded-brutal border-4 border-ink bg-blue shadow-brutal" />
            <div className="absolute -top-2 right-5 z-0 h-20 w-[78%] rotate-[3deg] rounded-brutal border-4 border-ink bg-lime shadow-brutal" />

            <div className="relative z-10 overflow-hidden rounded-brutal-lg border-4 border-ink bg-paper shadow-brutal-lg">
              <div className="flex items-center justify-between border-b-4 border-ink bg-yellow px-4 py-3">
                <div>
                  <p className="text-[0.65rem] font-black uppercase tracking-widest">
                    Smart suggestion
                  </p>
                  <h2 className="font-display text-4xl uppercase leading-none tracking-wide">
                    What now?
                  </h2>
                </div>
                <button
                  type="button"
                  aria-label="Close suggestions"
                  onClick={() => setOpen(false)}
                  className="grid size-11 place-items-center rounded-full border-3 border-ink bg-white shadow-brutal-sm active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                >
                  <X className="size-5" />
                </button>
              </div>

              {active ? (
                <motion.div
                  key={active.location.id}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={(_, info) => {
                    if (Math.abs(info.offset.x) > 90) dismissSuggestion(active.location.id);
                  }}
                  initial={{ opacity: 0, x: 60, rotate: 2 }}
                  animate={{ opacity: 1, x: 0, rotate: 0 }}
                  exit={{ opacity: 0, x: -60, rotate: -2 }}
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  className="p-3"
                >
                  <div className="relative h-60 overflow-hidden rounded-[1.6rem] border-4 border-ink">
                    <Image
                      src={active.location.images[0]}
                      alt={active.location.name}
                      fill
                      sizes="100vw"
                      className="object-cover"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent" />
                    <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                      {active.location.mustDo ? <CategoryPill category="MUST DO" /> : null}
                      {active.location.category.slice(0, 2).map((category) => (
                        <CategoryPill key={category} category={category} compact />
                      ))}
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <p className="text-[0.68rem] font-black uppercase tracking-widest">
                        {active.location.city}
                      </p>
                      <h3 className="font-display text-5xl uppercase leading-none tracking-wide">
                        {active.location.name}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-3 pt-4">
                    <div className="grid grid-cols-2 gap-2 text-xs font-black uppercase">
                      <div className="rounded-2xl border-3 border-ink bg-white p-3">
                        {formatDistance(active.distanceKm)}
                      </div>
                      <div className="rounded-2xl border-3 border-ink bg-white p-3">
                        {formatDriveTime(active.driveMinutes)}
                      </div>
                    </div>

                    <div className="rounded-brutal border-3 border-ink bg-lime p-3">
                      <div className="mb-1 flex items-center gap-2 text-xs font-black uppercase">
                        <Sparkles className="size-4" />
                        Why it is worth it
                      </div>
                      <p className="text-sm font-bold leading-snug">{active.reason}</p>
                    </div>

                    <p className="rounded-brutal border-3 border-ink bg-white p-3 text-xs font-black uppercase leading-tight">
                      Best moment: {active.bestMoment}
                    </p>

                    <div className="grid grid-cols-[1fr_auto] gap-2">
                      <Button asChild variant="blue" size="lg">
                        <a href={active.location.googleMapsUrl} target="_blank" rel="noreferrer">
                          <Navigation className="size-5" />
                          Google Maps
                        </a>
                      </Button>
                      <Button
                        size="lg"
                        variant="paper"
                        aria-label={`Show ${active.location.name} on map`}
                        onClick={() => {
                          selectLocation(active.location.id);
                          setActiveTab("map");
                          setOpen(false);
                        }}
                      >
                        Map
                      </Button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <Button
                        variant="orange"
                        onClick={() => dismissSuggestion(active.location.id)}
                      >
                        Next suggestion
                        <ArrowRight className="size-4" />
                      </Button>
                      <Button variant="paper" onClick={resetSuggestions}>
                        Reset
                        <RotateCcw className="size-4" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="space-y-4 p-5">
                  <p className="text-lg font-black uppercase leading-tight">
                    You swiped through every idea. That is impressively decisive.
                  </p>
                  <Button className="w-full" onClick={resetSuggestions}>
                    Reset suggestions
                    <RotateCcw className="size-4" />
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
