"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ZoomIn, RotateCcw, X, Compass } from "lucide-react";
import mapData from "@/data/map.json";
import { VN_PROVINCES } from "@/data/vnProvinces";
import type { Locale } from "./Navbar";

interface SelectedPlace {
  id: string;
  image: string;
  name: string;
  subtitle: string;
  dishes: string[];
  story: string;
}

type ViewBoxTuple = [number, number, number, number];

const NATIONAL_VIEWBOX: ViewBoxTuple = [220, 15, 730, 970];
const QUANG_VIEWBOX: ViewBoxTuple = [552, 472, 148, 120];
const HUB_PROVINCE_IDS = new Set(["VNDN", "VN27"]);

const REGION_SVG_COORDS: Record<string, { x: number; y: number }> = {
  north: { x: 495, y: 200 },
  quang: { x: 635, y: 514 },
  south: { x: 549, y: 821 },
};

const QUANG_POINT_SVG_COORDS: Record<
  string,
  {
    x: number;
    y: number;
    lx: number;
    ly: number;
    anchor: "start" | "middle" | "end";
  }
> = {
  danang: { x: 635, y: 500, lx: 635, ly: 494, anchor: "middle" },
  dienban: { x: 633, y: 513, lx: 628, ly: 513.5, anchor: "end" },
  hoian: { x: 645, y: 520, lx: 650, ly: 521, anchor: "start" },
  duyxuyen: { x: 626, y: 528, lx: 626, ly: 535.5, anchor: "middle" },
  namgiang: { x: 596, y: 534, lx: 596, ly: 527.5, anchor: "middle" },
};

const HOANG_SA_ISLANDS = [
  { cx: 806, cy: 438, r: 2.3 },
  { cx: 814, cy: 434, r: 1.9 },
  { cx: 821, cy: 441, r: 2.5 },
  { cx: 810, cy: 449, r: 2.1 },
  { cx: 824, cy: 451, r: 1.8 },
  { cx: 816, cy: 456, r: 1.6 },
];

const TRUONG_SA_ISLANDS = [
  { cx: 802, cy: 788, r: 2.2 },
  { cx: 814, cy: 784, r: 1.9 },
  { cx: 823, cy: 794, r: 2.4 },
  { cx: 809, cy: 801, r: 2.1 },
  { cx: 796, cy: 808, r: 1.8 },
  { cx: 818, cy: 811, r: 2.0 },
  { cx: 807, cy: 819, r: 1.7 },
];

export default function InteractiveMapSection({ locale }: { locale: Locale }) {
  const [zoomedQuang, setZoomedQuang] = useState(false);
  const [selectedPlace, setSelectedPlace] = useState<SelectedPlace | null>(
    null
  );
  const [hoveredProvince, setHoveredProvince] = useState<{
    id: string;
    name: string;
    x: number;
    y: number;
  } | null>(null);

  const [viewBox, setViewBox] = useState<ViewBoxTuple>(NATIONAL_VIEWBOX);
  const viewBoxRef = useRef<ViewBoxTuple>(NATIONAL_VIEWBOX);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  const section = mapData.section[locale];
  const timeline = mapData.timeline[locale];

  // Render hub provinces (Da Nang & Quang Nam) last so their white borders sit cleanly on top
  const orderedProvinces = useMemo(() => {
    const others = VN_PROVINCES.filter((p) => !HUB_PROVINCE_IDS.has(p.id));
    const hubs = VN_PROVINCES.filter((p) => HUB_PROVINCE_IDS.has(p.id));
    return [...others, ...hubs];
  }, []);

  // Smoothly animate SVG viewBox between National view and Xứ Quảng zoom
  useEffect(() => {
    const target = zoomedQuang ? QUANG_VIEWBOX : NATIONAL_VIEWBOX;
    const start = viewBoxRef.current;
    if (start.every((v, i) => Math.abs(v - target[i]) < 0.1)) return;

    const duration = 550;
    let frameId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      // Cubic ease-in-out
      const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const next: ViewBoxTuple = [
        start[0] + (target[0] - start[0]) * ease,
        start[1] + (target[1] - start[1]) * ease,
        start[2] + (target[2] - start[2]) * ease,
        start[3] + (target[3] - start[3]) * ease,
      ];
      viewBoxRef.current = next;
      setViewBox(next);
      if (t < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [zoomedQuang]);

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

  const handleProvinceMouseMove = (
    e: React.MouseEvent<SVGPathElement>,
    province: { id: string; name: string }
  ) => {
    const rect = mapContainerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setHoveredProvince({
      id: province.id,
      name: province.name,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleProvinceClick = (provinceId: string) => {
    if (HUB_PROVINCE_IDS.has(provinceId)) {
      const quangRegion = mapData.regions.find((r) => r.isHub);
      if (quangRegion) {
        handleSelectRegion(quangRegion);
      }
    }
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
          <div className="lg:col-span-6 bg-coconut/70 border border-terracotta/20 rounded-sm p-4 sm:p-6 relative overflow-hidden">
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-indigo font-semibold">
                <Compass className="w-4 h-4 text-terracotta shrink-0" aria-hidden="true" />
                <span>
                  {zoomedQuang
                    ? locale === "vi"
                      ? "Tọa độ Quảng Nam – Đà Nẵng"
                      : "Quang Nam – Da Nang Coordinates"
                    : locale === "vi"
                    ? "Bản đồ Ẩm thực Ba Miền"
                    : "Vietnam Three-Region Map"}
                </span>
              </span>

              {zoomedQuang ? (
                <button
                  type="button"
                  onClick={() => setZoomedQuang(false)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-indigo text-ivory rounded-sm hover:bg-indigo/90 transition-colors shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{section.resetBtn}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setZoomedQuang(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-terracotta text-ivory rounded-sm hover:bg-ceramic transition-colors shrink-0"
                >
                  <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{section.zoomBtn}</span>
                </button>
              )}
            </div>

            <div
              ref={mapContainerRef}
              className="relative mx-auto w-full max-w-[440px] select-none"
              onMouseLeave={() => setHoveredProvince(null)}
            >
              <svg
                viewBox={viewBox.map((n) => n.toFixed(1)).join(" ")}
                className="w-full h-auto max-h-[580px] overflow-visible"
                role="img"
                aria-label={
                  zoomedQuang
                    ? "Zoomed Map of Quang Nam and Da Nang"
                    : "Interactive Map of Vietnam Culinary Regions"
                }
              >
                {/* 63 Provinces Inline from vn.svg */}
                <g id="vn-provinces">
                  {orderedProvinces.map((province) => {
                    const isHub = HUB_PROVINCE_IDS.has(province.id);
                    const isHovered = hoveredProvince?.id === province.id;
                    const fill = isHub
                      ? isHovered
                        ? "#8E3519"
                        : "#A84323"
                      : isHovered
                      ? "#F2DFCE"
                      : "#FBF6EE";
                    const stroke = isHub ? "#FFFFFF" : "#D6B8A8";

                    return (
                      <path
                        key={province.id}
                        id={province.id}
                        data-name={province.name}
                        d={province.d}
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isHub ? 1.15 : 0.8}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        vectorEffect="non-scaling-stroke"
                        className={`transition-colors duration-150 ${
                          isHub ? "cursor-pointer" : "cursor-default"
                        }`}
                        onMouseMove={(e) =>
                          handleProvinceMouseMove(e, province)
                        }
                        onMouseLeave={() => setHoveredProvince(null)}
                        onClick={() => handleProvinceClick(province.id)}
                      />
                    );
                  })}
                </g>

                {/* National View: Sovereignty Archipelagos, Heritage Arc & 3 Region Markers */}
                {!zoomedQuang && (
                  <g className="transition-opacity duration-300">
                    {/* Hoang Sa Archipelago */}
                    <g id="qd-hoang-sa" aria-label="Quần đảo Hoàng Sa">
                      <circle
                        cx={815}
                        cy={445}
                        r={24}
                        fill="none"
                        stroke="#A84323"
                        strokeWidth={0.9}
                        strokeOpacity={0.32}
                        strokeDasharray="3 3"
                      />
                      {HOANG_SA_ISLANDS.map((isl, idx) => (
                        <circle
                          key={`hs-${idx}`}
                          cx={isl.cx}
                          cy={isl.cy}
                          r={isl.r}
                          fill="#D6B8A8"
                          stroke="#A84323"
                          strokeWidth={0.7}
                        />
                      ))}
                      <text
                        x={815}
                        y={482}
                        textAnchor="middle"
                        paintOrder="stroke"
                        stroke="#FBF6EE"
                        strokeWidth={4}
                        className="text-[14px] font-serif italic font-semibold fill-indigo/85"
                      >
                        QĐ. Hoàng Sa
                      </text>
                    </g>

                    {/* Truong Sa Archipelago */}
                    <g id="qd-truong-sa" aria-label="Quần đảo Trường Sa">
                      <circle
                        cx={810}
                        cy={802}
                        r={29}
                        fill="none"
                        stroke="#A84323"
                        strokeWidth={0.9}
                        strokeOpacity={0.32}
                        strokeDasharray="3 3"
                      />
                      {TRUONG_SA_ISLANDS.map((isl, idx) => (
                        <circle
                          key={`ts-${idx}`}
                          cx={isl.cx}
                          cy={isl.cy}
                          r={isl.r}
                          fill="#D6B8A8"
                          stroke="#A84323"
                          strokeWidth={0.7}
                        />
                      ))}
                      <text
                        x={810}
                        y={845}
                        textAnchor="middle"
                        paintOrder="stroke"
                        stroke="#FBF6EE"
                        strokeWidth={4}
                        className="text-[14px] font-serif italic font-semibold fill-indigo/85"
                      >
                        QĐ. Trường Sa
                      </text>
                    </g>

                    {/* Connecting Heritage Arc */}
                    <path
                      d="M495,200 Q605,355 635,514 T549,821"
                      fill="none"
                      stroke="#E8A838"
                      strokeWidth={2.4}
                      strokeDasharray="6 6"
                      strokeOpacity={0.85}
                      pointerEvents="none"
                    />

                    {/* Three Culinary Region Markers */}
                    {mapData.regions.map((region) => {
                      const content = region[locale];
                      const coords = REGION_SVG_COORDS[region.id] ?? {
                        x: region.x,
                        y: region.y,
                      };
                      return (
                        <g
                          key={region.id}
                          className="cursor-pointer group"
                          onClick={() => handleSelectRegion(region)}
                        >
                          {region.isHub && (
                            <circle
                              cx={coords.x}
                              cy={coords.y}
                              r={28}
                              fill="#A84323"
                              fillOpacity={0.18}
                            />
                          )}
                          <circle
                            cx={coords.x}
                            cy={coords.y}
                            r={region.isHub ? 11 : 9}
                            fill={region.isHub ? "#A84323" : "#1E3A4C"}
                            stroke="#FFFFFF"
                            strokeWidth={2.8}
                          />
                          <text
                            x={coords.x + 18}
                            y={coords.y + 6}
                            paintOrder="stroke"
                            stroke="#FBF6EE"
                            strokeWidth={6}
                            strokeLinejoin="round"
                            className="text-[19px] font-serif font-bold fill-ink group-hover:fill-terracotta transition-colors"
                          >
                            {content.name}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                )}

                {/* Zoomed Xứ Quảng View: Thu Bồn River + 5 Culinary & Heritage Coordinates */}
                {zoomedQuang && (
                  <g>
                    {/* Stylized Thu Bon River flowing through Quang Nam */}
                    <path
                      d="M598,538 Q618,530 630,522 T647,518"
                      fill="none"
                      stroke="#1E3A4C"
                      strokeWidth={1.1}
                      strokeOpacity={0.45}
                      strokeLinecap="round"
                      pointerEvents="none"
                    />
                    <text
                      x={612}
                      y={537}
                      paintOrder="stroke"
                      stroke="#A84323"
                      strokeWidth={0.8}
                      className="text-[3.1px] italic fill-ivory/95"
                      pointerEvents="none"
                    >
                      Sông Thu Bồn
                    </text>

                    {mapData.quangPoints.map((pt) => {
                      const content = pt[locale];
                      const coords = QUANG_POINT_SVG_COORDS[pt.id];
                      if (!coords) return null;
                      return (
                        <g
                          key={pt.id}
                          className="cursor-pointer group"
                          onClick={() => handleSelectQuangPoint(pt)}
                        >
                          <circle
                            cx={coords.x}
                            cy={coords.y}
                            r={4.8}
                            fill="#E8A838"
                            fillOpacity={0.28}
                          />
                          <circle
                            cx={coords.x}
                            cy={coords.y}
                            r={2.3}
                            fill="#FFFFFF"
                            stroke="#A84323"
                            strokeWidth={0.9}
                          />
                          <text
                            x={coords.lx}
                            y={coords.ly}
                            textAnchor={coords.anchor}
                            paintOrder="stroke"
                            stroke="#FBF6EE"
                            strokeWidth={1.4}
                            strokeLinejoin="round"
                            className="text-[4.2px] font-serif font-bold fill-ink group-hover:fill-terracotta transition-colors"
                          >
                            {content.name}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                )}
              </svg>

              {/* Province Hover Tooltip */}
              {hoveredProvince && (
                <div
                  role="tooltip"
                  className="pointer-events-none absolute z-20 px-2.5 py-1 text-xs font-medium bg-ink/90 text-ivory rounded-sm shadow-md whitespace-nowrap -translate-x-1/2 -translate-y-full"
                  style={{
                    left: hoveredProvince.x,
                    top: Math.max(28, hoveredProvince.y - 10),
                  }}
                >
                  {hoveredProvince.name}
                </div>
              )}
            </div>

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
