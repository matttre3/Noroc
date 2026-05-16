"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Category, Coordinates } from "@/types/trip";

export type AppTab = "map" | "days" | "nearby" | "places" | "info";

type RoadtripState = {
  activeTab: AppTab;
  selectedDay: number;
  roadtripMode: boolean;
  activeFilters: Category[];
  selectedLocationId?: string;
  userLocation?: Coordinates;
  dismissedSuggestionIds: string[];
  suggestionOpen: boolean;
  miniMapLocationId?: string;
  setActiveTab: (tab: AppTab) => void;
  setSelectedDay: (day: number) => void;
  setRoadtripMode: (enabled: boolean) => void;
  toggleFilter: (category: Category) => void;
  clearFilters: () => void;
  selectLocation: (id?: string) => void;
  setUserLocation: (location?: Coordinates) => void;
  dismissSuggestion: (id: string) => void;
  resetSuggestions: () => void;
  setSuggestionOpen: (open: boolean) => void;
  setMiniMapLocation: (id?: string) => void;
};

export const useRoadtripStore = create<RoadtripState>()(
  persist(
    (set) => ({
      activeTab: "map",
      selectedDay: 1,
      roadtripMode: false,
      activeFilters: [],
      selectedLocationId: undefined,
      userLocation: undefined,
      dismissedSuggestionIds: [],
      suggestionOpen: false,
      miniMapLocationId: undefined,
      setActiveTab: (activeTab) => set({ activeTab }),
      setSelectedDay: (selectedDay) => set({ selectedDay }),
      setRoadtripMode: (roadtripMode) => set({ roadtripMode }),
      toggleFilter: (category) =>
        set((state) => ({
          activeFilters: state.activeFilters.includes(category)
            ? state.activeFilters.filter((item) => item !== category)
            : [...state.activeFilters, category]
        })),
      clearFilters: () => set({ activeFilters: [] }),
      selectLocation: (selectedLocationId) => set({ selectedLocationId }),
      setUserLocation: (userLocation) => set({ userLocation }),
      dismissSuggestion: (id) =>
        set((state) => ({
          dismissedSuggestionIds: Array.from(new Set([...state.dismissedSuggestionIds, id]))
        })),
      resetSuggestions: () => set({ dismissedSuggestionIds: [] }),
      setSuggestionOpen: (suggestionOpen) => set({ suggestionOpen }),
      setMiniMapLocation: (miniMapLocationId) => set({ miniMapLocationId })
    }),
    {
      name: "noroc-roadtrip-store",
      partialize: (state) => ({
        selectedDay: state.selectedDay,
        roadtripMode: state.roadtripMode,
        activeFilters: state.activeFilters,
        dismissedSuggestionIds: state.dismissedSuggestionIds
      })
    }
  )
);
