"use client";

import { Gauge, Route } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useRoadtripStore } from "@/store/roadtrip-store";

type RoadtripModeToggleProps = {
  className?: string;
};

export function RoadtripModeToggle({ className }: RoadtripModeToggleProps) {
  const enabled = useRoadtripStore((state) => state.roadtripMode);
  const setRoadtripMode = useRoadtripStore((state) => state.setRoadtripMode);

  return (
    <button
      type="button"
      aria-pressed={enabled}
      onClick={() => setRoadtripMode(!enabled)}
      className={cn(
        "flex min-h-14 items-center gap-3 rounded-full border-4 border-ink bg-paper px-3 py-2 text-left shadow-brutal transition active:translate-x-[4px] active:translate-y-[4px] active:shadow-none",
        enabled && "bg-yellow",
        className
      )}
    >
      <span className="grid size-10 place-items-center rounded-full border-3 border-ink bg-blue text-yellow">
        {enabled ? <Gauge className="size-5" /> : <Route className="size-5" />}
      </span>
      <span className="flex-1">
        <span className="block text-[0.62rem] font-black uppercase tracking-widest">
          Modalità roadtrip
        </span>
        <span className="block text-xs font-black uppercase leading-tight">
          {enabled ? "Focus sul percorso" : "Tutte le scoperte visibili"}
        </span>
      </span>
      <span className="relative h-8 w-14 rounded-full border-3 border-ink bg-yellow">
        <motion.span
          className="absolute top-0.5 grid size-6 place-items-center rounded-full border-2 border-ink bg-yellow text-[0.6rem] font-black"
          animate={{ x: enabled ? 24 : 3 }}
          transition={{ type: "spring", stiffness: 500, damping: 28 }}
        >
          {enabled ? "ON" : "GO"}
        </motion.span>
      </span>
    </button>
  );
}
