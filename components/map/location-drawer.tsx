"use client";

import type React from "react";
import Image from "next/image";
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
      aria-label={`${location.name} details`}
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
        aria-label="Close location drawer"
        onClick={() => selectLocation(undefined)}
        className="absolute right-4 top-4 z-20 grid size-11 place-items-center rounded-full border-3 border-ink bg-white shadow-brutal-sm"
      >
        <X className="size-5" />
      </button>

      <div className="max-h-[78dvh] overflow-y-auto pb-28 no-scrollbar">
        <div className="relative m-3 h-64 overflow-hidden rounded-[1.7rem] border-4 border-ink">
          <Image
            src={location.images[0]}
            alt={location.name}
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-14 text-white">
            <p className="text-[0.7rem] font-black uppercase tracking-widest">
              {location.city}
            </p>
            <h2 className="font-display text-5xl uppercase leading-none tracking-wide">
              {location.name}
            </h2>
          </div>
          {location.mustDo ? (
            <div className="absolute left-4 top-4">
              <CategoryPill category="MUST DO" />
            </div>
          ) : null}
        </div>

        <div className="space-y-4 px-4">
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {location.category.map((category) => (
              <CategoryPill key={category} category={category} />
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs font-black uppercase">
            <div className="rounded-brutal border-3 border-ink bg-white p-3 shadow-brutal-sm">
              <MapPinned className="mb-1 size-5" />
              {formatDistance(distanceKm)}
            </div>
            <div className="rounded-brutal border-3 border-ink bg-white p-3 shadow-brutal-sm">
              <Clock3 className="mb-1 size-5" />
              {formatDriveTime(driveMinutes)}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <InfoChip
              icon={<Star className="size-5" />}
              label="Priority"
              value={location.mustDo ? "⭐ MUST DO" : "Worth a look"}
              tone={location.mustDo ? "bg-yellow" : "bg-white"}
            />
            <InfoChip
              icon={<WalletCards className="size-5" />}
              label="Cost"
              value={`${location.estimatedCost.min}-${location.estimatedCost.max} ${location.estimatedCost.currency}`}
              tone="bg-lime"
            />
            <InfoChip
              icon={<Sparkles className="size-5" />}
              label="Wonder"
              value={`${location.wonderLevel}/10`}
              tone="bg-pink text-white"
            />
            <InfoChip
              icon={<Zap className="size-5" />}
              label="Visit"
              value={location.estimatedVisitTime}
              tone="bg-blue text-white"
            />
          </div>

          <div className="rounded-brutal border-4 border-ink bg-white p-4 shadow-brutal">
            <h3 className="font-display text-3xl uppercase leading-none tracking-wide">
              Curated read
            </h3>
            <p className="mt-2 text-sm font-bold leading-snug">{location.description}</p>
          </div>

          <div className="grid gap-3">
            <ProgressMeter label="Fame level" value={location.fameLevel} color="bg-blue" />
            <ProgressMeter label="Wonder level" value={location.wonderLevel} color="bg-yellow" />
            <ProgressMeter
              label="Touristy level"
              value={location.touristyLevel}
              color="bg-orange"
            />
          </div>

          <div className="grid gap-2 text-sm font-bold">
            {location.bestTime ? (
              <TextBlock title="Best time" text={location.bestTime} tone="bg-lime" />
            ) : null}
            {location.parkingInfo ? (
              <TextBlock title="Parking notes" text={location.parkingInfo} tone="bg-yellow" />
            ) : null}
            <div className="rounded-brutal border-3 border-ink bg-white p-3">
              <p className="text-[0.68rem] font-black uppercase tracking-widest">Useful tips</p>
              <ul className="mt-2 space-y-2">
                {location.tips.map((tip) => (
                  <li key={tip} className="flex gap-2">
                    <span className="mt-1 size-2 shrink-0 rounded-full bg-pink" />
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
                Open in Google Maps
                <ArrowUpRight className="size-5" />
              </a>
            </Button>
            <div className="grid grid-cols-2 gap-2">
              <Button asChild={Boolean(location.website)} size="lg" variant="paper" disabled={!location.website}>
                {location.website ? (
                  <a href={location.website} target="_blank" rel="noreferrer">
                    Website
                    <ExternalLink className="size-4" />
                  </a>
                ) : (
                  <span>Website</span>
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
                Show Nearby
              </Button>
            </div>
          </div>

          <section className="space-y-3">
            <div>
              <p className="text-[0.68rem] font-black uppercase tracking-widest">Nearby stack</p>
              <h3 className="font-display text-4xl uppercase leading-none tracking-wide">
                Around here
              </h3>
            </div>
            <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-4 no-scrollbar">
              {nearby.map((nearbyLocation) => (
                <div key={nearbyLocation.id} className="w-64 shrink-0">
                  <LocationCard location={nearbyLocation} compact actionLabel="Open" />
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
