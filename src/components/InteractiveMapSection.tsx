"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ZoomIn, RotateCcw, Compass } from "lucide-react";
import mapData from "@/data/map.json";
import type { Locale } from "./Navbar";
import type { DetailDrawerData } from "./DetailDrawer";

interface InteractiveMapSectionProps {
  locale: Locale;
  onSelectDetail: (data: DetailDrawerData) => void;
}

export default function InteractiveMapSection({
  locale,
  onSelectDetail,
}: InteractiveMapSectionProps) {
  const [zoomedQuang, setZoomedQuang] = useState(false);
  const [activeEraIndex, setActiveEraIndex] = useState(0);

  const section = mapData.section[locale];
  const timeline = mapData.timeline[locale];
  const activeMilestone = timeline[activeEraIndex] ?? timeline[0];

  const handleSelectRegion = (region: (typeof mapData.regions)[number]) => {
    if (region.isHub && !zoomedQuang) {
      setZoomedQuang(true);
    }
    const content = region[locale];
    onSelectDetail({
      kind: "region",
      title: content.name,
      tag: content.subtitle,
      image: region.image,
      story: content.story,
      dishes: content.dishes,
      mapsQuery: `${content.name}, Vietnam`,
    });
  };

  const handleSelectQuangPoint = (
    pt: (typeof mapData.quangPoints)[number]
  ) => {
    const content = pt[locale];
    onSelectDetail({
      kind: "region",
      title: content.name,
      tag: content.subtitle,
      image: pt.image,
      story: content.story,
      dishes: content.dishes,
      mapsQuery: `${content.name}, Quảng Nam - Đà Nẵng`,
    });
  };

  return (
    <section
      id="map"
      className="py-16 md:py-24 bg-ivory border-b border-terracotta/15"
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
                    <path
                      d="M140,35 C180,30 220,55 215,95 C210,125 180,145 170,180 C162,210 190,245 225,280 C255,310 265,365 250,415 C235,465 190,485 165,520 C145,545 120,545 110,515 C100,485 135,455 155,420 C175,385 200,335 175,285 C155,245 120,210 115,170 C110,130 95,95 110,60 C118,42 128,36 140,35 Z"
                      fill="#FAF6F0"
                      stroke="#C0562B"
                      strokeWidth="2"
                      strokeOpacity="0.45"
                    />
                    <path
                      d="M165,95 Q215,195 225,295 T165,495"
                      fill="none"
                      stroke="#E5A93C"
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
                              fill="#C0562B"
                              fillOpacity="0.14"
                            />
                          )}
                          <circle
                            cx={region.x}
                            cy={region.y}
                            r={region.isHub ? "10" : "8"}
                            fill={region.isHub ? "#C0562B" : "#1A1D24"}
                            stroke="#FAF6F0"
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
                    <path
                      d="M160,30 L240,45 L265,120 L290,210 L260,315 L140,325 L45,275 L55,175 L110,95 Z"
                      fill="#FAF6F0"
                      stroke="#C0562B"
                      strokeWidth="2"
                      strokeOpacity="0.5"
                    />
                    <path
                      d="M75,260 Q145,235 195,205 T265,185"
                      fill="none"
                      stroke="#1A1D24"
                      strokeWidth="2.5"
                      strokeOpacity="0.4"
                    />
                    <text
                      x="118"
                      y="242"
                      className="text-[10px] italic fill-ink/70"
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
                            fill="#E5A93C"
                            fillOpacity="0.25"
                          />
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r="8"
                            fill="#C0562B"
                            stroke="#FAF6F0"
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

          {/* Interactive Timeline (4 Milestones) */}
          <div className="lg:col-span-6">
            <h3 className="font-serif font-bold text-2xl text-ink mb-2">
              {section.timelineHeading}
            </h3>
            <p className="text-sm text-ink-muted mb-6">
              {locale === "vi"
                ? "Chọn từng mốc thời gian để khám phá câu chuyện và tư liệu hình ảnh."
                : "Select a milestone below to explore its story and archival imagery."}
            </p>

            {/* 4 Clean Milestone Selectors */}
            <div
              role="tablist"
              aria-label={section.timelineHeading}
              className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5 mb-6"
            >
              {timeline.map((step, idx) => {
                const isActive = idx === activeEraIndex;
                return (
                  <button
                    key={step.era}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveEraIndex(idx)}
                    className={`text-left p-3.5 rounded-sm border transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-terracotta text-ivory border-terracotta shadow-sm"
                        : "bg-coconut/60 text-ink border-terracotta/20 hover:border-terracotta/50"
                    }`}
                  >
                    <span
                      className={`block text-[11px] uppercase tracking-[0.16em] font-semibold mb-1 ${
                        isActive ? "text-hoian-gold" : "text-terracotta"
                      }`}
                    >
                      {step.era}
                    </span>
                    <span className="block font-serif font-bold text-sm leading-snug line-clamp-2">
                      {step.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Milestone Detail Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeMilestone.era}-${locale}`}
                role="tabpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="bg-coconut/65 border border-terracotta/20 rounded-sm overflow-hidden"
              >
                {activeMilestone.image && (
                  <div className="h-52 w-full overflow-hidden bg-ink">
                    <img
                      src={activeMilestone.image}
                      alt={activeMilestone.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-6">
                  <span className="inline-block text-xs uppercase tracking-[0.18em] text-terracotta font-semibold mb-1.5">
                    {activeMilestone.era}
                  </span>
                  <h4 className="font-serif font-bold text-xl text-ink mb-2.5">
                    {activeMilestone.title}
                  </h4>
                  <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                    {activeMilestone.desc}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
