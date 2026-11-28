"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Utensils, Landmark, Sparkles, Music, Camera } from "lucide-react";
import pillarsData from "@/data/pillars.json";
import type { Locale } from "./Navbar";

const iconMap: Record<string, React.ReactNode> = {
  cuisine: <Utensils className="w-4 h-4" aria-hidden="true" />,
  architecture: <Landmark className="w-4 h-4" aria-hidden="true" />,
  festivals: <Sparkles className="w-4 h-4" aria-hidden="true" />,
  arts: <Music className="w-4 h-4" aria-hidden="true" />,
};

interface PillarItem {
  name: string;
  tag: string;
  desc: string;
  image?: string;
}

export default function CulturalPillars({ locale }: { locale: Locale }) {
  const [activeId, setActiveId] = useState(pillarsData.pillars[0].id);
  const section = pillarsData.section[locale];
  const gallery = pillarsData.gallery[locale];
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
                  {(group.items as PillarItem[]).map((item) => (
                    <article
                      key={item.name}
                      className="bg-ivory border border-terracotta/15 rounded-sm hover:border-terracotta/45 transition-colors flex flex-col overflow-hidden group"
                    >
                      {item.image && (
                        <div className="h-44 w-full overflow-hidden bg-coconut">
                          <img
                            src={item.image}
                            alt={item.name}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                      )}
                      <div className="p-6 flex-1 flex flex-col justify-between">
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
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Three-Region Culinary Photo Gallery */}
        <div className="mt-16 pt-12 border-t border-terracotta/20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-terracotta font-semibold mb-2">
                <Camera className="w-4 h-4" aria-hidden="true" />
                {locale === "vi" ? "Tư liệu hình ảnh" : "Visual Archive"}
              </span>
              <h3 className="font-serif font-bold text-2xl sm:text-3xl text-ink">
                {gallery.title}
              </h3>
            </div>
            <p className="text-sm text-ink-muted max-w-xl leading-relaxed">
              {gallery.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4">
            {gallery.items.map((photo, idx) => (
              <motion.figure
                key={photo.src}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group relative overflow-hidden rounded-sm border border-terracotta/20 bg-ivory"
              >
                <div className="aspect-[4/3] overflow-hidden bg-coconut">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <figcaption className="p-3 sm:p-4 flex items-center justify-between gap-2 bg-ivory">
                  <span className="font-serif font-bold text-sm sm:text-base text-ink leading-snug">
                    {photo.title}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-terracotta font-semibold shrink-0">
                    {photo.region}
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
