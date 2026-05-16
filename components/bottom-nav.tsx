"use client";

import type React from "react";
import { CalendarDays, Info, Map, MapPinPlus, Search } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { type AppTab, useRoadtripStore } from "@/store/roadtrip-store";

const tabs: { id: AppTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "map", label: "Mappa", icon: Map },
  { id: "days", label: "Giorni", icon: CalendarDays },
  { id: "nearby", label: "Vicino", icon: MapPinPlus },
  { id: "places", label: "Posti", icon: Search },
  { id: "info", label: "Info", icon: Info }
];

export function BottomNav() {
  const activeTab = useRoadtripStore((state) => state.activeTab);
  const setActiveTab = useRoadtripStore((state) => state.setActiveTab);

  return (
    <nav
      aria-label="Navigazione principale"
      className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-3xl px-3 safe-pb"
    >
      <div className="grid grid-cols-5 gap-1 rounded-[1.55rem] border-4 border-ink bg-paper p-1.5 shadow-brutal-lg">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = tab.id === activeTab;

          return (
            <button
              key={tab.id}
              type="button"
              aria-current={isActive ? "page" : undefined}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "relative flex min-h-16 flex-col items-center justify-center gap-1 rounded-[1.05rem] border-3 border-transparent text-[0.64rem] font-black uppercase tracking-tight transition",
                isActive
                  ? "border-ink bg-yellow shadow-brutal-sm"
                  : "hover:border-ink hover:bg-yellow active:bg-red active:text-yellow"
              )}
            >
              {isActive ? (
                <motion.span
                  layoutId="nav-pop"
                  className="absolute inset-0 -z-10 rounded-[1.05rem] bg-yellow"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              ) : null}
              <Icon className="size-5" />
              {tab.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
