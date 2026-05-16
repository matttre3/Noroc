"use client";

import { motion } from "framer-motion";
import { dayRoutes } from "@/data/itinerary";
import { cn } from "@/lib/utils";
import { useRoadtripStore } from "@/store/roadtrip-store";

export function DaySelector() {
  const selectedDay = useRoadtripStore((state) => state.selectedDay);
  const setSelectedDay = useRoadtripStore((state) => state.setSelectedDay);

  return (
    <div className="-mx-4 flex snap-x gap-3 overflow-x-auto overscroll-x-contain px-4 pb-3 touch-pan-x no-scrollbar">
      {dayRoutes.map((route) => {
        const active = route.day === selectedDay;
        return (
          <motion.button
            key={route.day}
            type="button"
            onClick={() => setSelectedDay(route.day)}
            whileTap={{ scale: 0.96, rotate: -1 }}
            className={cn(
              "relative min-w-[10.75rem] snap-start overflow-hidden rounded-brutal border-4 border-ink p-3 text-left shadow-brutal-sm",
              active ? "bg-yellow" : "bg-yellow"
            )}
          >
            <div
              className="absolute -right-4 -top-4 size-16 rounded-full border-4 border-ink"
              style={{ background: route.color }}
            />
            <p className="text-[0.65rem] font-black uppercase tracking-widest">Giorno {route.day}</p>
            <p className="relative z-10 font-display text-3xl uppercase leading-none tracking-wide">
              {route.title}
            </p>
          </motion.button>
        );
      })}
    </div>
  );
}
