"use client";

import { Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useRoadtripStore } from "@/store/roadtrip-store";

export function WhatNowButton() {
  const activeTab = useRoadtripStore((state) => state.activeTab);
  const setSuggestionOpen = useRoadtripStore((state) => state.setSuggestionOpen);

  return (
    <motion.button
      type="button"
      aria-label="Open smart nearby suggestion"
      initial={{ scale: 0.88, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileTap={{ scale: 0.92, rotate: -2 }}
      onClick={() => setSuggestionOpen(true)}
      className="fixed bottom-[6.5rem] right-4 z-40 flex h-16 items-center gap-2 rounded-full border-4 border-ink bg-pink px-4 font-black uppercase text-white shadow-brutal-lg transition hover:bg-orange md:right-[calc(50%-23rem)]"
    >
      <Sparkles className="size-5" />
      <span className="text-sm leading-none">{activeTab === "nearby" ? "Nearby idea" : "What now?"}</span>
    </motion.button>
  );
}
