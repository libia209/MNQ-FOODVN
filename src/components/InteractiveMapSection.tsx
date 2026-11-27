"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ZoomIn, RotateCcw, X, Compass } from "lucide-react";
import mapData from "@/data/map.json";
import type { Locale } from "./Navbar";

interface SelectedPlace {
  id: string;
  image: string;
  name: string;
  subtitle: string;
  dishes: string[];
  story: string;
}

export default function InteractiveMapSection({ locale }: { locale: Locale }) {
  const [zoomedQuang, setZoomedQuang] = useState(false);
  const [selectedPlace, setSelectedPlace] = useState<SelectedPlace | null>(
    null
  );

  const section = mapData.section[locale];
  const timeline = mapData.timeline[locale];

  const handleSelectRegion = (region: (typeof mapData.regions)[number]) => {
    if (region.isHub && !zoomedQuang) {
      setZoomedQuang(true);
    }
    const content = region[locale];
    setSelectedPlace({
      id: region.id,
      image: region.image,
      name: content.name,
      subtitle: content.subtitle,
      dishes: content.dishes,
      story: content.story,
    });
  };

  const handleSelectQuangPoint = (
    pt: (typeof mapData.quangPoints)[number]
  ) => {
    const content = pt[locale];
    setSelectedPlace({
      id: pt.id,
      image: pt.image,
      name: content.name,
      subtitle: content.subtitle,
      dishes: content.dishes,
      story: content.story,
    });
  };

  return (
    <section
      id="map"
      className="py-20 md:py-28 bg-ivory border-b border-terracotta/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Interactive Map Canvas */}
          <div className="lg:col-span-6 bg-coconut/70 border border-terracotta/20 rounded-sm p-6 relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-indigo font-semibold">
                <Compass className="w-4 h-4 text-terracotta" aria-hidden="true" />
                {zoomedQuang
                  ? locale === "vi"
                    ? "Tọa độ Quảng Nam – Đà Nẵng"
                    : "Quang Nam – Da Nang Coordinates"
                  : locale === "vi"
                  ? "Bản đồ Ẩm thực Ba Miền"
                  : "Vietnam Three-Region Map"}
              </span>

              {zoomedQuang ? (
                <button
                  type="button"
                  onClick={() => setZoomedQuang(false)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-indigo text-ivory rounded-sm hover:bg-indigo/90 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{section.resetBtn}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setZoomedQuang(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-terracotta text-ivory rounded-sm hover:bg-ceramic transition-colors"
                >
                  <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{section.zoomBtn}</span>
                </button>
              )}
            </div>

            <AnimatePresence mode="wait">
              {!zoomedQuang ? (
                <motion.div
                  key="national-map"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.04 }}
                  transition={{ duration: 0.4 }}
                  className="relative mx-auto max-w-[360px]"
                >
                  <svg
                    viewBox="0 0 340 580"
                    className="w-full h-auto"
                    role="img"
                    aria-label="Interactive Map of Vietnam Culinary Regions"
                  >
                    {/* Stylized S-shape silhouette of Vietnam */}
                    <path
                      d="M140,35 C180,30 220,55 215,95 C210,125 180,145 170,180 C162,210 190,245 225,280 C255,310 265,365 250,415 C235,465 190,485 165,520 C145,545 120,545 110,515 C100,485 135,455 155,420 C175,385 200,335 175,285 C155,245 120,210 115,170 C110,130 95,95 110,60 C118,42 128,36 140,35 Z"
                      fill="#FDFBF7"
                      stroke="#A8442A"
                      strokeWidth="2"
                      strokeOpacity="0.45"
                    />
                    {/* Connecting Heritage Arc */}
                    <path
                      d="M165,95 Q215,195 225,295 T165,495"
                      fill="none"
                      stroke="#E8A838"
                      strokeWidth="2"
                      strokeDasharray="5 5"
                    />

                    {mapData.regions.map((region) => {
                      const content = region[locale];
                      return (
                        <g
                          key={region.id}
                          className="cursor-pointer group"
                          onClick={() => handleSelectRegion(region)}
                        >
                          {region.isHub && (
                            <circle
                              cx={region.x}
                              cy={region.y}
                              r="24"
                              fill="#A8442A"
                              fillOpacity="0.14"
                            />
                          )}
                          <circle
                            cx={region.x}
                            cy={region.y}
                            r={region.isHub ? "10" : "8"}
                            fill={region.isHub ? "#A8442A" : "#1E3A4C"}
                            stroke="#FDFBF7"
                            strokeWidth="2.5"
                          />
                          <text
                            x={region.x + 16}
                            y={region.y + 4}
                            className="text-[13px] font-serif font-bold fill-ink"
                          >
                            {content.name}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </motion.div>
              ) : (
                <motion.div
                  key="quang-zoom-map"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="relative mx-auto max-w-[380px]"
                >
                  <svg
                    viewBox="0 0 340 360"
                    className="w-full h-auto"
                    role="img"
                    aria-label="Zoomed Map of Quang Nam and Da Nang"
                  >
                    {/* Stylized Quang Nam - Da Nang Terrain */}
                    <path
                      d="M160,30 L240,45 L265,120 L290,210 L260,315 L140,325 L45,275 L55,175 L110,95 Z"
                      fill="#FDFBF7"
                      stroke="#A8442A"
                      strokeWidth="2"
                      strokeOpacity="0.5"
                    />
                    {/* Thu Bon River */}
                    <path
                      d="M75,260 Q145,235 195,205 T265,185"
                      fill="none"
                      stroke="#1E3A4C"
                      strokeWidth="2.5"
                      strokeOpacity="0.45"
                    />
                    <text
                      x="118"
                      y="242"
                      className="text-[10px] italic fill-indigo/75"
                    >
                      Sông Thu Bồn
                    </text>

                    {mapData.quangPoints.map((pt) => {
                      const content = pt[locale];
                      return (
                        <g
                          key={pt.id}
                          className="cursor-pointer"
                          onClick={() => handleSelectQuangPoint(pt)}
                        >
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r="16"
                            fill="#E8A838"
                            fillOpacity="0.22"
                          />
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r="8"
                            fill="#A8442A"
                            stroke="#FDFBF7"
                            strokeWidth="2"
                          />
                          <text
                            x={pt.x}
                            y={pt.y - 14}
                            textAnchor="middle"
                            className="text-[12px] font-serif font-bold fill-ink"
                          >
                            {content.name}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Quick Coordinate Pills */}
            <div className="mt-4 pt-4 border-t border-terracotta/15 flex flex-wrap gap-2">
              {(zoomedQuang ? mapData.quangPoints : mapData.regions).map(
                (item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      zoomedQuang
                        ? handleSelectQuangPoint(
                            item as (typeof mapData.quangPoints)[number]
                          )
                        : handleSelectRegion(
                            item as (typeof mapData.regions)[number]
                          )
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-ivory border border-terracotta/25 rounded-sm text-ink hover:border-terracotta hover:text-terracotta transition-colors"
                  >
                    <MapPin className="w-3 h-3 text-terracotta" aria-hidden="true" />
                    <span>{item[locale].name}</span>
                  </button>
                )
              )}
            </div>
          </div>

          {/* Historical Timeline */}
          <div className="lg:col-span-6">
            <h3 className="font-serif font-bold text-2xl text-ink mb-6">
              {section.timelineHeading}
            </h3>

            <ol className="relative border-l-2 border-terracotta/30 ml-3 space-y-8">
              {timeline.map((step, idx) => (
                <motion.li
                  key={step.era}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="pl-7 relative"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-terracotta border-2 border-ivory"
                  />
                  <span className="inline-block text-xs uppercase tracking-[0.18em] text-terracotta font-semibold mb-1">
                    {step.era}
                  </span>
                  <h4 className="font-serif font-bold text-lg text-ink mb-1.5">
                    {step.title}
                  </h4>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {step.desc}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* Pop-up Modal / Drawer for Map Coordinate */}
      <AnimatePresence>
        {selectedPlace && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedPlace(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="map-modal-title"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-ivory border border-terracotta/25 rounded-sm max-w-lg w-full overflow-hidden shadow-2xl"
            >
              <div className="relative h-56 w-full bg-indigo">
                <img
                  src={selectedPlace.image}
                  alt={selectedPlace.name}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedPlace(null)}
                  aria-label="Close modal"
                  className="absolute top-3 right-3 p-2 bg-ink/70 hover:bg-terracotta text-ivory rounded-full transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-terracotta font-semibold mb-1">
                  {selectedPlace.subtitle}
                </p>
                <h3
                  id="map-modal-title"
                  className="font-serif font-bold text-2xl text-ink mb-3"
                >
                  {selectedPlace.name}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed mb-5">
                  {selectedPlace.story}
                </p>

                <div>
                  <h4 className="text-xs uppercase tracking-[0.16em] text-indigo font-semibold mb-2">
                    {locale === "vi" ? "Món ăn đặc trưng" : "Signature Dishes"}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedPlace.dishes.map((dish) => (
                      <span
                        key={dish}
                        className="px-3 py-1 text-xs font-medium bg-coconut border border-terracotta/20 text-ceramic rounded-sm"
                      >
                        {dish}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
