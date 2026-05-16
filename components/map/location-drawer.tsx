"use client";

import type React from "react";
import {
  ArrowUpRight,
  Clock3,
  ExternalLink,
  MapPinned,
  Navigation,
  Sparkles,
  Star,
  WalletCards,
  X,
  Zap
} from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ProgressMeter } from "@/components/ui/progress-meter";
import { CategoryPill } from "@/components/shared/category-pill";
import { LocationCard } from "@/components/shared/location-card";
import { locationById } from "@/data/locations";
import {
  distanceFromUser,
  estimateDriveMinutes,
  formatDistance,
  formatDriveTime,
  getNearbyLocations
} from "@/lib/geo";
import { useRoadtripStore } from "@/store/roadtrip-store";

export function LocationDrawer() {
  const selectedLocationId = useRoadtripStore((state) => state.selectedLocationId);
  const selectLocation = useRoadtripStore((state) => state.selectLocation);
  const userLocation = useRoadtripStore((state) => state.userLocation);
  const setActiveTab = useRoadtripStore((state) => state.setActiveTab);

  const location = selectedLocationId ? locationById.get(selectedLocationId) : undefined;
  if (!location) return null;

  const distanceKm = distanceFromUser(location, userLocation);
  const driveMinutes = estimateDriveMinutes(distanceKm);
  const nearby = getNearbyLocations(location);

  return (
    <motion.aside
      className="fixed inset-x-0 bottom-0 z-40 mx-auto max-h-[82dvh] max-w-3xl overflow-hidden rounded-t-[2rem] border-4 border-b-0 border-ink bg-paper shadow-brutal-lg"
      role="dialog"
      aria-modal="false"
      aria-label={`Dettagli di ${location.name}`}
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", stiffness: 260, damping: 28 }}
      drag="y"
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={{ top: 0, bottom: 0.18 }}
      onDragEnd={(_, info) => {
        if (info.offset.y > 110) selectLocation(undefined);
      }}
    >
      <div className="mx-auto mt-3 h-2 w-20 rounded-full border-2 border-ink bg-ink/20" />
      <button
        type="button"
        aria-label="Chiudi scheda luogo"
        onClick={() => selectLocation(undefined)}
        className="absolute right-4 top-4 z-20 grid size-11 place-items-center rounded-full border-3 border-ink bg-yellow shadow-brutal-sm"
      >
        <X className="size-5" />
      </button>

      <div className="max-h-[78dvh] overflow-y-auto pb-28 no-scrollbar">
        <div className="m-3 rounded-[1.7rem] border-4 border-ink bg-blue p-5 text-yellow shadow-brutal">
          <p className="text-[0.7rem] font-black uppercase tracking-widest">{location.city}</p>
          <h2 className="mt-2 font-display text-5xl uppercase leading-none tracking-wide">
            {location.name}
          </h2>
          <p className="mt-3 text-xs font-black uppercase">
            Scheda rapida senza immagini finte
          </p>
        </div>

        <div className="space-y-4 px-4">
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {location.category.map((category) => (
              <CategoryPill key={category} category={category} />
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs font-black uppercase">
            <div className="rounded-brutal border-3 border-ink bg-yellow p-3 shadow-brutal-sm">
              <MapPinned className="mb-1 size-5" />
              {formatDistance(distanceKm)}
            </div>
            <div className="rounded-brutal border-3 border-ink bg-yellow p-3 shadow-brutal-sm">
              <Clock3 className="mb-1 size-5" />
              {formatDriveTime(driveMinutes)}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <InfoChip
              icon={<Star className="size-5" />}
              label="Priorità"
              value={location.mustDo ? "⭐ Da non perdere" : "Merita uno stop"}
              tone={location.mustDo ? "bg-yellow" : "bg-yellow"}
            />
            <InfoChip
              icon={<WalletCards className="size-5" />}
              label="Costo"
              value={`${location.estimatedCost.min}-${location.estimatedCost.max} ${location.estimatedCost.currency}`}
              tone="bg-yellow"
            />
            <InfoChip
              icon={<Sparkles className="size-5" />}
              label="Meraviglia"
              value={`${location.wonderLevel}/10`}
              tone="bg-red text-yellow"
            />
            <InfoChip
              icon={<Zap className="size-5" />}
              label="Visita"
              value={location.estimatedVisitTime}
              tone="bg-blue text-yellow"
            />
          </div>

          <div className="rounded-brutal border-4 border-ink bg-yellow p-4 shadow-brutal">
            <h3 className="font-display text-3xl uppercase leading-none tracking-wide">
              Nota curata
            </h3>
            <p className="mt-2 text-sm font-bold leading-snug">{location.description}</p>
          </div>

          <div className="grid gap-3">
            <ProgressMeter label="Fama" value={location.fameLevel} color="bg-blue" />
            <ProgressMeter label="Meraviglia" value={location.wonderLevel} color="bg-yellow" />
            <ProgressMeter
              label="Turistico"
              value={location.touristyLevel}
              color="bg-red"
            />
          </div>

          <div className="grid gap-2 text-sm font-bold">
            {location.bestTime ? (
              <TextBlock title="Momento migliore" text={location.bestTime} tone="bg-yellow" />
            ) : null}
            {location.parkingInfo ? (
              <TextBlock title="Parcheggio" text={location.parkingInfo} tone="bg-yellow" />
            ) : null}
            <div className="rounded-brutal border-3 border-ink bg-yellow p-3">
              <p className="text-[0.68rem] font-black uppercase tracking-widest">Consigli utili</p>
              <ul className="mt-2 space-y-2">
                {location.tips.map((tip) => (
                  <li key={tip} className="flex gap-2">
                    <span className="mt-1 size-2 shrink-0 rounded-full bg-red" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-2">
            <Button asChild size="lg" variant="blue" className="w-full">
              <a href={location.googleMapsUrl} target="_blank" rel="noreferrer">
                <Navigation className="size-5" />
                Apri in Google Maps
                <ArrowUpRight className="size-5" />
              </a>
            </Button>
            <div className="grid grid-cols-2 gap-2">
              <Button asChild={Boolean(location.website)} size="lg" variant="paper" disabled={!location.website}>
                {location.website ? (
                  <a href={location.website} target="_blank" rel="noreferrer">
                    Sito
                    <ExternalLink className="size-4" />
                  </a>
                ) : (
                  <span>Sito</span>
                )}
              </Button>
              <Button
                size="lg"
                variant="orange"
                onClick={() => {
                  setActiveTab("nearby");
                  selectLocation(undefined);
                }}
              >
                Vedi vicini
              </Button>
            </div>
          </div>

          <section className="space-y-3">
            <div>
              <p className="text-[0.68rem] font-black uppercase tracking-widest">Vicino a qui</p>
              <h3 className="font-display text-4xl uppercase leading-none tracking-wide">
                Intorno
              </h3>
            </div>
            <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-4 no-scrollbar">
              {nearby.map((nearbyLocation) => (
                <div key={nearbyLocation.id} className="w-64 shrink-0">
                  <LocationCard location={nearbyLocation} compact actionLabel="Apri" />
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </motion.aside>
  );
}

function InfoChip({
  icon,
  label,
  value,
  tone
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  tone: string;
}) {
  return (
    <div className={`rounded-brutal border-3 border-ink p-3 shadow-brutal-sm ${tone}`}>
      {icon}
      <p className="mt-2 text-[0.62rem] font-black uppercase tracking-widest">{label}</p>
      <p className="text-sm font-black uppercase leading-tight">{value}</p>
    </div>
  );
}

function TextBlock({ title, text, tone }: { title: string; text: string; tone: string }) {
  return (
    <div className={`rounded-brutal border-3 border-ink p-3 shadow-brutal-sm ${tone}`}>
      <p className="text-[0.68rem] font-black uppercase tracking-widest">{title}</p>
      <p>{text}</p>
    </div>
  );
}
