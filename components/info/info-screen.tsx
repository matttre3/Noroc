"use client";

import {
  ArrowUpRight,
  CarFront,
  CheckCircle2,
  Languages,
  LifeBuoy,
  Plane,
  RotateCcw,
  ThermometerSun
} from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { infoSections } from "@/data/info";
import { cn } from "@/lib/utils";
import { useRoadtripStore } from "@/store/roadtrip-store";

const icons = [CarFront, Plane, LifeBuoy, CarFront, ThermometerSun, Languages, CheckCircle2];

export function InfoScreen() {
  const resetSuggestions = useRoadtripStore((state) => state.resetSuggestions);
  const dismissedCount = useRoadtripStore((state) => state.dismissedSuggestionIds.length);

  return (
    <section className="min-h-[100dvh] px-4 pb-32 safe-pt">
      <div className="mx-auto max-w-5xl space-y-5">
        <header className="flag-gradient relative overflow-hidden rounded-brutal-lg border-4 border-ink p-4 text-white shadow-brutal-lg">
          <div className="absolute -right-8 top-4 size-28 rotate-12 rounded-[2rem] border-4 border-ink bg-yellow" />
          <div className="absolute -bottom-8 right-24 size-20 rounded-full border-4 border-ink bg-red" />
          <p className="relative text-[0.7rem] font-black uppercase tracking-widest">
            Dashboard utile
          </p>
          <h1 className="relative font-display text-6xl uppercase leading-none tracking-wide">
            Info
          </h1>
          <p className="relative mt-2 max-w-2xl text-sm font-bold leading-snug">
            Le cose noiose ma importanti del roadtrip, rese abbastanza chiare da usarle davvero.
          </p>
        </header>

        <div className="rounded-brutal border-4 border-ink bg-paper p-4 shadow-brutal">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[0.68rem] font-black uppercase tracking-widest">
                Memoria suggerimenti
              </p>
              <p className="text-sm font-black uppercase leading-tight">
                {dismissedCount} idee nascoste fino al reset
              </p>
            </div>
            <Button variant="orange" onClick={resetSuggestions}>
              <RotateCcw className="size-4" />
              Ripristina
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {infoSections.map((section, index) => {
            const Icon = icons[index % icons.length];

            return (
              <motion.section
                key={section.title}
                initial={{ opacity: 0, y: 18, rotate: index % 2 ? 0.8 : -0.8 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ delay: index * 0.04, type: "spring", stiffness: 260, damping: 28 }}
                className="overflow-hidden rounded-brutal border-4 border-ink bg-paper shadow-brutal"
              >
                <div className={cn("flex items-center gap-3 border-b-4 border-ink p-4", section.accent)}>
                  <div className="grid size-12 place-items-center rounded-full border-3 border-ink bg-white shadow-brutal-sm">
                    <Icon className="size-6" />
                  </div>
                  <h2 className="font-display text-4xl uppercase leading-none tracking-wide">
                    {section.title}
                  </h2>
                </div>
                <div className="divide-y-3 divide-ink">
                  {section.items.map((item) => (
                    <div key={`${section.title}-${item.label}`} className="p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-black uppercase tracking-widest">{item.label}</p>
                          <p className="mt-1 text-sm font-bold leading-snug">{item.value}</p>
                          {item.note ? <p className="mt-1 text-xs font-bold">{item.note}</p> : null}
                        </div>
                        {item.href ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Apri ${item.label}`}
                            className="grid size-10 shrink-0 place-items-center rounded-full border-3 border-ink bg-yellow shadow-brutal-sm transition active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                          >
                            <ArrowUpRight className="size-5" />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.section>
            );
          })}
        </div>
      </div>
    </section>
  );
}
