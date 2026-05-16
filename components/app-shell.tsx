"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DaysScreen } from "@/components/days/days-screen";
import { InfoScreen } from "@/components/info/info-screen";
import { MapScreen } from "@/components/map/map-screen";
import { NearbyScreen } from "@/components/nearby/nearby-screen";
import { PlacesScreen } from "@/components/places/places-screen";
import { BottomNav } from "@/components/bottom-nav";
import { SuggestionStack } from "@/components/suggestions/suggestion-stack";
import { WhatNowButton } from "@/components/suggestions/what-now-button";
import { defaultUserLocation } from "@/lib/geo";
import { useRoadtripStore } from "@/store/roadtrip-store";

const screens = {
  map: MapScreen,
  days: DaysScreen,
  nearby: NearbyScreen,
  places: PlacesScreen,
  info: InfoScreen
};

export function AppShell() {
  const activeTab = useRoadtripStore((state) => state.activeTab);
  const setUserLocation = useRoadtripStore((state) => state.setUserLocation);
  const Screen = screens[activeTab];

  useEffect(() => {
    if (!("geolocation" in navigator)) {
      setUserLocation(defaultUserLocation);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
      },
      () => setUserLocation(defaultUserLocation),
      {
        enableHighAccuracy: true,
        timeout: 6000,
        maximumAge: 1000 * 60 * 5
      }
    );
  }, [setUserLocation]);

  return (
    <main className="relative min-h-[100dvh] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 18, rotate: -0.35 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          exit={{ opacity: 0, y: -14, rotate: 0.35 }}
          transition={{ type: "spring", stiffness: 280, damping: 28 }}
          className="min-h-[100dvh]"
        >
          <Screen />
        </motion.div>
      </AnimatePresence>
      <WhatNowButton />
      <SuggestionStack />
      <BottomNav />
    </main>
  );
}
