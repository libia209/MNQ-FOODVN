"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Utensils, Landmark, Sparkles, Music, Camera, ArrowRight } from "lucide-react";
import pillarsData from "@/data/pillars.json";
import InteractiveKeyword from "./InteractiveKeyword";
import type { Locale } from "./Navbar";
import type { DetailDrawerData } from "./DetailDrawer";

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
  kind?: "dish" | "ingredient";
  story?: string;
  ingredients?: { name: string; role: string }[];
  tips?: string;
  places?: { name: string; address: string }[];
  terroir?: string;
  process?: string;
  pairings?: string[];
  mapsQuery?: string;
}

interface CulturalPillarsProps {
  locale: Locale;
  onSelectDetail: (data: DetailDrawerData) => void;
}

export default function CulturalPillars({
  locale,
  onSelectDetail,
}: CulturalPillarsProps) {
  const [activeId, setActiveId] = useState(pillarsData.pillars[0].id);
  const section = pillarsData.section[locale];
  const gallery = pillarsData.gallery[locale];
  const activePillar =
    pillarsData.pillars.find((p) => p.id === activeId) ??
    pillarsData.pillars[0];
  const content = activePillar[locale];

  const handleCardClick = (item: PillarItem) => {
    onSelectDetail({
      kind: item.kind === "ingredient" ? "ingredient" : "dish",
      title: item.name,
      tag: item.tag,
      image: item.image,
      story: item.story || item.desc,
      ingredients: item.ingredients,
      tips: item.tips,
      places: item.places,
      terroir: item.terroir,
      process: item.process,
      pairings: item.pairings,
      mapsQuery: item.mapsQuery,
    });
  };

  return (
    <section
      id="pillars"
      className="py-16 md:py-24 bg-coconut/60 border-b border-terracotta/15"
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
            className="space-y-12"
          >
            <div className="bg-ivory border border-terracotta/15 p-6 sm:p-8 rounded-sm">
              <span className="inline-block text-[11px] uppercase tracking-[0.2em] font-semibold px-3 py-1 bg-indigo/10 text-indigo rounded-sm mb-3">
                {content.badge}
              </span>
              <h3 className="font-serif font-bold text-2xl sm:text-3xl text-ink mb-3">
                {content.title}
              </h3>
              <p className="text-ink-muted leading-relaxed max-w-3xl">
                {content.intro}
                {activePillar.id === "cuisine" && locale === "vi" && (
                  <>
                    {" "}
                    Đặc biệt, sợi Cao Lầu không thể tách rời{" "}
                    <InteractiveKeyword
                      term="nước tro Cù Lao Chàm"
                      category="Bí quyết phố Hội"
                      explanation="Tro củi từ đảo Cù Lao Chàm chứa độ kiềm tự nhiên giúp hạt gạo ngâm nở vừa, tạo sắc vàng ươm và độ dai giòn đặc trưng cho sợi Cao Lầu."
                    />{" "}
                    cùng mạch nước mát lành từ{" "}
                    <InteractiveKeyword
                      term="giếng Bá Lễ"
                      category="Di tích Hội An"
                      explanation="Giếng cổ Chăm Pa hàng trăm năm tuổi tại kiệt Trần Hưng Đạo (Hội An), nổi tiếng với nguồn nước ngọt thanh không phèn dùng để nhào bột Cao Lầu."
                    />
                    .
                  </>
                )}
                {activePillar.id === "cuisine" && locale === "en" && (
                  <>
                    {" "}
                    Notably, Hoi An Cao Lau relies on{" "}
                    <InteractiveKeyword
                      term="Cu Lao Cham wood ash"
                      category="Hoi An Craft"
                      explanation="Natural alkaline lye made from island wood ash gives Cao Lau noodles their signature amber hue and springy bite."
                    />{" "}
                    and mineral water drawn from the ancient{" "}
                    <InteractiveKeyword
                      term="Ba Le well"
                      category="Heritage Well"
                      explanation="A centuries-old Champa-era brick well in Hoi An prized for its pure, sweet water used exclusively in Cao Lau dough."
                    />
                    .
                  </>
                )}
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

                {/* Progressive Disclosure Layer 1 Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {(group.items as PillarItem[]).map((item) => (
                    <article
                      key={item.name}
                      onClick={() => handleCardClick(item)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleCardClick(item);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      className="cursor-pointer bg-ivory border border-terracotta/15 rounded-sm hover:border-terracotta/55 hover:-translate-y-1 hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden group focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
                    >
                      {item.image && (
                        <div className="h-44 w-full overflow-hidden bg-coconut">
                          <img
                            src={item.image}
                            alt={item.name}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                      )}
                      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                        <div>
                          <span className="inline-block text-[11px] uppercase tracking-[0.16em] text-terracotta font-semibold mb-1.5">
                            {item.tag}
                          </span>
                          <h5 className="font-serif font-bold text-lg text-ink mb-2 leading-snug">
                            {item.name}
                          </h5>
                          <p className="text-sm text-ink-muted leading-relaxed line-clamp-2">
                            {item.desc}
                          </p>
                        </div>

                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta group-hover:translate-x-1 transition-transform">
                          <span>
                            {locale === "vi" ? "Xem chi tiết" : "View details"}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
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
                onClick={() =>
                  onSelectDetail({
                    kind: "dish",
                    title: photo.title,
                    tag: photo.region,
                    image: photo.src,
                    story: gallery.subtitle,
                    mapsQuery: `${photo.title} Việt Nam`,
                  })
                }
                className="cursor-pointer group relative overflow-hidden rounded-sm border border-terracotta/20 bg-ivory hover:-translate-y-1 hover:shadow-md transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden bg-coconut">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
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
