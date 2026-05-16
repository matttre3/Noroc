"use client";

import type React from "react";
import Image from "next/image";
import { ArrowRight, Clock3, MapPinned, Navigation, Route, Timer } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CategoryPill } from "@/components/shared/category-pill";
import { DaySelector } from "@/components/days/day-selector";
import { MiniMapModal } from "@/components/days/mini-map-modal";
import { dayRoutes } from "@/data/itinerary";
import { locationById } from "@/data/locations";
import { estimateDriveMinutes, formatDriveTime, haversineKm } from "@/lib/geo";
import { cn } from "@/lib/utils";
import { useRoadtripStore } from "@/store/roadtrip-store";
import type { Location } from "@/types/trip";

export function DaysScreen() {
  const selectedDay = useRoadtripStore((state) => state.selectedDay);
  const setActiveTab = useRoadtripStore((state) => state.setActiveTab);
  const route = dayRoutes.find((item) => item.day === selectedDay) ?? dayRoutes[0];
  const stops = route.stopIds
    .map((id) => locationById.get(id))
    .filter((location): location is Location => Boolean(location));

  return (
    <section className="min-h-[100dvh] px-4 pb-32 safe-pt">
      <div className="mx-auto max-w-3xl space-y-5">
        <header className="rounded-brutal-lg border-4 border-ink bg-paper p-4 shadow-brutal-lg">
          <p className="flex items-center gap-2 text-[0.7rem] font-black uppercase tracking-widest">
            <Route className="size-4" />
            Roadtrip timeline
          </p>
          <h1 className="font-display text-6xl uppercase leading-none tracking-wide">
            Days
          </h1>
          <p className="mt-2 text-sm font-bold leading-snug">
            Pick a day here to see the real trip order, stops, driving chunks, and notes from
            the Romania plan.
          </p>
        </header>

        <DaySelector />

        <AnimatePresence mode="wait">
          <motion.div
            key={route.day}
            initial={{ opacity: 0, x: 34, rotate: 1 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            exit={{ opacity: 0, x: -34, rotate: -1 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className="overflow-hidden rounded-brutal-lg border-4 border-ink bg-paper shadow-brutal-lg"
          >
            <div className="relative h-56 border-b-4 border-ink">
              <Image
                src={route.heroImage}
                alt={route.title}
                fill
                sizes="100vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <Badge className="mb-2 bg-yellow text-ink">Day {route.day}</Badge>
                <h2 className="font-display text-5xl uppercase leading-none tracking-wide">
                  {route.title}
                </h2>
                <p className="text-sm font-black uppercase">{route.route}</p>
              </div>
            </div>

            <div className="space-y-4 p-4">
              <p className="text-sm font-bold leading-snug">{route.summary}</p>
              <div className="grid grid-cols-2 gap-2 text-xs font-black uppercase md:grid-cols-4">
                <RouteStat icon={<Clock3 className="size-5" />} label="ETA" value={route.eta} />
                <RouteStat icon={<Timer className="size-5" />} label="Drive" value={route.driveTime} />
                <RouteStat
                  icon={<MapPinned className="size-5" />}
                  label="Distance"
                  value={`${route.distanceKm} km`}
                />
                <Button variant="blue" onClick={() => setActiveTab("map")} className="h-full">
                  Open map
                  <ArrowRight className="size-4" />
                </Button>
              </div>
              <div className="rounded-brutal border-3 border-ink bg-lime p-3">
                <p className="text-[0.68rem] font-black uppercase tracking-widest">Route notes</p>
                <ul className="mt-2 space-y-1 text-sm font-bold">
                  {route.notes.map((note) => (
                    <li key={note}>• {note}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="space-y-4">
          <div>
            <p className="text-[0.7rem] font-black uppercase tracking-widest">
              Suggested order
            </p>
            <h2 className="font-display text-5xl uppercase leading-none tracking-wide">
              Stops
            </h2>
          </div>

          {stops.map((stop, index) => (
            <DayStopCard
              key={stop.id}
              stop={stop}
              index={index}
              previous={index > 0 ? stops[index - 1] : undefined}
              isLast={index === stops.length - 1}
            />
          ))}
        </div>
      </div>
      <MiniMapModal />
    </section>
  );
}

function RouteStat({
  icon,
  label,
  value
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-brutal border-3 border-ink bg-white p-3 shadow-brutal-sm">
      {icon}
      <p className="mt-1 text-[0.62rem] tracking-widest">{label}</p>
      <p className="leading-tight">{value}</p>
    </div>
  );
}

function DayStopCard({
  stop,
  previous,
  index,
  isLast
}: {
  stop: Location;
  previous?: Location;
  index: number;
  isLast: boolean;
}) {
  const setMiniMapLocation = useRoadtripStore((state) => state.setMiniMapLocation);
  const driveMinutes = previous
    ? estimateDriveMinutes(haversineKm(previous.coordinates, stop.coordinates))
    : 0;

  return (
    <motion.article
      layout
      tabIndex={0}
      role="button"
      onClick={() => setMiniMapLocation(stop.id)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") setMiniMapLocation(stop.id);
      }}
      whileTap={{ scale: 0.985, rotate: -0.5 }}
      className="relative grid cursor-pointer grid-cols-[4.25rem_1fr] gap-3 rounded-brutal border-4 border-ink bg-paper p-3 shadow-brutal transition hover:bg-white"
    >
      {!isLast ? (
        <div className="absolute left-[2.95rem] top-20 h-[calc(100%+1rem)] w-1 rounded-full bg-ink" />
      ) : null}
      <div
        className={cn(
          "relative z-10 grid size-16 place-items-center rounded-full border-4 border-ink font-display text-4xl shadow-brutal-sm",
          stop.mustDo ? "bg-yellow shadow-glow" : "bg-blue text-white"
        )}
      >
        {stop.mustDo ? "★" : index + 1}
      </div>

      <div className="min-w-0 space-y-3">
        <div className="grid grid-cols-[6rem_1fr] gap-3">
          <div className="relative h-24 overflow-hidden rounded-2xl border-3 border-ink">
            <Image src={stop.images[0]} alt={stop.name} fill sizes="30vw" className="object-cover" />
          </div>
          <div className="min-w-0">
            <p className="text-[0.65rem] font-black uppercase tracking-widest">{stop.city}</p>
            <h3 className="font-display text-3xl uppercase leading-none tracking-wide">
              {stop.name}
            </h3>
            <div className="mt-2 flex gap-1 overflow-x-auto no-scrollbar">
              {stop.mustDo ? <CategoryPill category="MUST DO" compact /> : null}
              {stop.category.slice(0, 2).map((category) => (
                <CategoryPill key={category} category={category} compact />
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-[0.68rem] font-black uppercase">
          <div className="rounded-2xl border-3 border-ink bg-white p-2">
            {previous ? formatDriveTime(driveMinutes) : "Start here"}
          </div>
          <div className="rounded-2xl border-3 border-ink bg-white p-2">
            {stop.estimatedVisitTime}
          </div>
        </div>

        <p className="rounded-2xl border-3 border-ink bg-lime p-3 text-xs font-black uppercase leading-tight">
          {stop.routeNote ?? stop.tips[0]}
        </p>

        <Button asChild variant="blue" size="sm" onClick={(event) => event.stopPropagation()}>
          <a href={stop.googleMapsUrl} target="_blank" rel="noreferrer">
            <Navigation className="size-4" />
            Google Maps
          </a>
        </Button>
      </div>
    </motion.article>
  );
}
