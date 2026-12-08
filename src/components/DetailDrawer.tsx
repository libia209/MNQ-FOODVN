"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Clock, ExternalLink, Sparkles, Utensils, Compass } from "lucide-react";
import type { Locale } from "./Navbar";

export interface DetailDrawerData {
  kind: "dish" | "ingredient" | "artisan" | "directory" | "region";
  title: string;
  tag: string;
  image?: string;
  story: string;
  quote?: string;
  ingredients?: { name: string; role: string }[];
  tips?: string;
  places?: { name: string; address: string }[];
  terroir?: string;
  process?: string;
  pairings?: string[];
  location?: string;
  hours?: string;
  dishes?: string[];
  mapsQuery?: string;
}

interface DetailDrawerProps {
  data: DetailDrawerData | null;
  locale: Locale;
  onClose: () => void;
}

export default function DetailDrawer({ data, locale, onClose }: DetailDrawerProps) {
  useEffect(() => {
    if (!data) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [data, onClose]);

  const mapsUrl = (query: string) =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

  return (
    <AnimatePresence>
      {data && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-sm flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-title"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-ivory text-ink h-full overflow-y-auto shadow-2xl border-l border-terracotta/25 flex flex-col"
          >
            {/* Header Image */}
            {data.image && (
              <div className="relative h-64 sm:h-72 w-full shrink-0 bg-ink">
                <img
                  src={data.image}
                  alt={data.title}
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/30"
                />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={locale === "vi" ? "Đóng chi tiết" : "Close details"}
                  className="absolute top-4 right-4 p-2.5 rounded-full bg-ink/75 hover:bg-terracotta text-ivory transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-hoian-gold"
                >
                  <X className="w-5 h-5" />
                </button>
                <span className="absolute bottom-4 left-6 inline-block text-[11px] uppercase tracking-[0.2em] font-semibold px-3 py-1 bg-terracotta text-ivory rounded-sm">
                  {data.tag}
                </span>
              </div>
            )}

            {!data.image && (
              <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-terracotta/15">
                <span className="text-[11px] uppercase tracking-[0.2em] font-semibold px-3 py-1 bg-terracotta/10 text-terracotta rounded-sm">
                  {data.tag}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={locale === "vi" ? "Đóng chi tiết" : "Close details"}
                  className="p-2 rounded-full bg-coconut hover:bg-terracotta hover:text-ivory text-ink transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-6 flex-1">
              <div>
                <h2
                  id="drawer-title"
                  className="font-serif font-bold text-2xl sm:text-3xl text-ink leading-tight mb-3"
                >
                  {data.title}
                </h2>
                {data.quote && (
                  <blockquote className="font-editorial italic text-base text-ceramic border-l-2 border-hoian-gold pl-4 mb-4">
                    {data.quote}
                  </blockquote>
                )}
                <p className="text-ink-muted leading-relaxed text-base">
                  {data.story}
                </p>
              </div>

              {/* Dish: Key Ingredients Table */}
              {data.ingredients && data.ingredients.length > 0 && (
                <div className="bg-coconut/70 border border-terracotta/15 rounded-sm p-5">
                  <h3 className="flex items-center gap-2 font-serif font-bold text-lg text-ink mb-3">
                    <Utensils className="w-4 h-4 text-terracotta" aria-hidden="true" />
                    <span>
                      {locale === "vi" ? "Nguyên liệu cốt lõi" : "Core Ingredients"}
                    </span>
                  </h3>
                  <div className="divide-y divide-terracotta/15">
                    {data.ingredients.map((ing) => (
                      <div
                        key={ing.name}
                        className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
                      >
                        <span className="font-semibold text-ink">{ing.name}</span>
                        <span className="text-ink-muted">{ing.role}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Dish: Authentic Tips */}
              {data.tips && (
                <div className="border-l-2 border-terracotta pl-4 py-1">
                  <h3 className="flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-terracotta font-semibold mb-1.5">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {locale === "vi"
                        ? "Bí quyết thưởng thức chuẩn vị"
                        : "Authentic Tasting Ritual"}
                    </span>
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {data.tips}
                  </p>
                </div>
              )}

              {/* Dish: Recommended Places with Google Maps */}
              {data.places && data.places.length > 0 && (
                <div>
                  <h3 className="flex items-center gap-2 font-serif font-bold text-lg text-ink mb-3">
                    <Compass className="w-4 h-4 text-terracotta" aria-hidden="true" />
                    <span>
                      {locale === "vi"
                        ? "Gợi ý địa điểm thưởng thức"
                        : "Recommended Spots"}
                    </span>
                  </h3>
                  <div className="space-y-3">
                    {data.places.map((place) => (
                      <div
                        key={place.name}
                        className="p-4 bg-coconut/60 border border-terracotta/15 rounded-sm flex items-start justify-between gap-3"
                      >
                        <div>
                          <p className="font-semibold text-sm text-ink">
                            {place.name}
                          </p>
                          <p className="text-xs text-ink-muted mt-0.5">
                            {place.address}
                          </p>
                        </div>
                        <a
                          href={mapsUrl(`${place.name} ${place.address}`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-terracotta hover:bg-ceramic text-ivory rounded-sm shrink-0 transition-colors"
                        >
                          <span>Google Maps</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Ingredient: Terroir, Process, Pairings */}
              {data.terroir && (
                <div className="bg-coconut/70 border border-terracotta/15 rounded-sm p-5 space-y-4">
                  <div>
                    <h3 className="text-xs uppercase tracking-[0.18em] text-terracotta font-semibold mb-1">
                      {locale === "vi" ? "Thổ nhưỡng & Nguồn gốc" : "Terroir & Origin"}
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {data.terroir}
                    </p>
                  </div>
                  {data.process && (
                    <div>
                      <h3 className="text-xs uppercase tracking-[0.18em] text-terracotta font-semibold mb-1">
                        {locale === "vi"
                          ? "Quy trình chế biến truyền thống"
                          : "Traditional Craft Process"}
                      </h3>
                      <p className="text-sm text-ink-muted leading-relaxed">
                        {data.process}
                      </p>
                    </div>
                  )}
                  {data.pairings && data.pairings.length > 0 && (
                    <div>
                      <h3 className="text-xs uppercase tracking-[0.18em] text-terracotta font-semibold mb-2">
                        {locale === "vi" ? "Món ăn kết hợp" : "Culinary Pairings"}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {data.pairings.map((pair) => (
                          <span
                            key={pair}
                            className="px-3 py-1 text-xs font-medium bg-ivory border border-terracotta/25 text-ink rounded-sm"
                          >
                            {pair}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Artisan / Directory / Region metadata */}
              {(data.location || data.hours || data.dishes) && (
                <div className="bg-coconut/70 border border-terracotta/15 rounded-sm p-5 space-y-3">
                  {data.location && (
                    <div className="flex items-start gap-2.5 text-sm">
                      <MapPin className="w-4 h-4 text-terracotta shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-ink">{data.location}</span>
                    </div>
                  )}
                  {data.hours && (
                    <div className="flex items-start gap-2.5 text-sm">
                      <Clock className="w-4 h-4 text-terracotta shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-ink-muted">{data.hours}</span>
                    </div>
                  )}
                  {data.dishes && data.dishes.length > 0 && (
                    <div className="pt-2">
                      <p className="text-xs uppercase tracking-[0.16em] text-terracotta font-semibold mb-2">
                        {locale === "vi" ? "Món ăn đặc trưng" : "Signature Dishes"}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {data.dishes.map((dish) => (
                          <span
                            key={dish}
                            className="px-3 py-1 text-xs font-medium bg-ivory border border-terracotta/20 text-ceramic rounded-sm"
                          >
                            {dish}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Direct Google Maps CTA */}
              {data.mapsQuery && (
                <a
                  href={mapsUrl(data.mapsQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 px-5 bg-terracotta hover:bg-ceramic text-ivory text-sm font-semibold rounded-sm transition-colors"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {locale === "vi"
                      ? "Chỉ đường Google Maps"
                      : "Directions on Google Maps"}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
