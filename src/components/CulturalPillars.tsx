"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Utensils, Landmark, Sparkles, Music } from "lucide-react";
import pillarsData from "@/data/pillars.json";
import type { Locale } from "./Navbar";

const iconMap: Record<string, React.ReactNode> = {
  cuisine: <Utensils className="w-4 h-4" aria-hidden="true" />,
  architecture: <Landmark className="w-4 h-4" aria-hidden="true" />,
  festivals: <Sparkles className="w-4 h-4" aria-hidden="true" />,
  arts: <Music className="w-4 h-4" aria-hidden="true" />,
};

export default function CulturalPillars({ locale }: { locale: Locale }) {
  const [activeId, setActiveId] = useState(pillarsData.pillars[0].id);
  const section = pillarsData.section[locale];
  const activePillar =
    pillarsData.pillars.find((p) => p.id === activeId) ??
    pillarsData.pillars[0];
  const content = activePillar[locale];

  return (
    <section
      id="pillars"
      className="py-20 md:py-28 bg-coconut/60 border-b border-terracotta/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs uppercase tracking-[0.22em] text-terracotta font-semibold mb-3">
            {section.eyebrow}
          </p>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-ink leading-tight mb-4">
            {section.heading}
          </h2>
          <p className="text-ink-muted text-base sm:text-lg leading-relaxed">
            {section.description}
          </p>
        </div>

        {/* Interactive Tabs */}
        <div
          role="tablist"
          aria-label={section.heading}
          className="flex flex-wrap gap-2.5 mb-10 border-b border-terracotta/20 pb-4"
        >
          {pillarsData.pillars.map((pillar) => {
            const isActive = pillar.id === activeId;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(pillar.id)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-sm text-sm font-semibold transition-all duration-200 border ${
                  isActive
                    ? "bg-terracotta text-ivory border-terracotta shadow-sm"
                    : "bg-ivory text-ink border-terracotta/20 hover:border-terracotta/50 hover:text-terracotta"
                }`}
              >
                {iconMap[pillar.id]}
                <span>{pillar[locale].tab}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activePillar.id}-${locale}`}
            role="tabpanel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="space-y-10"
          >
            <div className="bg-ivory border border-terracotta/15 p-6 sm:p-8 rounded-sm">
              <span className="inline-block text-[11px] uppercase tracking-[0.2em] font-semibold px-3 py-1 bg-indigo/10 text-indigo rounded-sm mb-3">
                {content.badge}
              </span>
              <h3 className="font-serif font-bold text-2xl sm:text-3xl text-ink mb-3">
                {content.title}
              </h3>
              <p className="text-ink-muted leading-relaxed max-w-4xl">
                {content.intro}
              </p>
            </div>

            {content.groups.map((group) => (
              <div key={group.heading}>
                <div className="flex items-center gap-4 mb-5">
                  <h4 className="font-serif font-bold text-xl text-ceramic">
                    {group.heading}
                  </h4>
                  <div className="flex-1 editorial-rule" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {group.items.map((item) => (
                    <article
                      key={item.name}
                      className="bg-ivory border border-terracotta/15 p-6 rounded-sm hover:border-terracotta/45 transition-colors flex flex-col justify-between"
                    >
                      <div>
                        <span className="inline-block text-[11px] uppercase tracking-[0.16em] text-terracotta font-semibold mb-2">
                          {item.tag}
                        </span>
                        <h5 className="font-serif font-bold text-lg text-ink mb-2.5 leading-snug">
                          {item.name}
                        </h5>
                        <p className="text-sm text-ink-muted leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
