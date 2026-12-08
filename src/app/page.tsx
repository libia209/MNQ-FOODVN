"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";
import Navbar, { type Locale } from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StorySection from "@/components/StorySection";
import CulturalPillars from "@/components/CulturalPillars";
import InteractiveMapSection from "@/components/InteractiveMapSection";
import StoriesAndSoundscape from "@/components/StoriesAndSoundscape";
import ExperienceAndFooter from "@/components/ExperienceAndFooter";
import DetailDrawer, { type DetailDrawerData } from "@/components/DetailDrawer";

export default function HomePage() {
  const [locale, setLocale] = useState<Locale>("vi");
  const [detailData, setDetailData] = useState<DetailDrawerData | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const toggleLocale = () => {
    setLocale((prev) => (prev === "vi" ? "en" : "vi"));
  };

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-ink">
      <Navbar locale={locale} onToggleLocale={toggleLocale} />
      <main className="flex-1">
        <HeroSection locale={locale} />
        <StorySection locale={locale} />
        <CulturalPillars locale={locale} onSelectDetail={setDetailData} />
        <InteractiveMapSection locale={locale} onSelectDetail={setDetailData} />
        <StoriesAndSoundscape locale={locale} onSelectDetail={setDetailData} />
        <ExperienceAndFooter locale={locale} onSelectDetail={setDetailData} />
      </main>

      {/* Layer 2 Progressive Disclosure Drawer */}
      <DetailDrawer
        data={detailData}
        locale={locale}
        onClose={() => setDetailData(null)}
      />

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label={locale === "vi" ? "Lên đầu trang" : "Back to top"}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-terracotta hover:bg-ceramic text-ivory shadow-lg border border-hoian-gold/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-hoian-gold"
          >
            <ArrowUp className="w-5 h-5" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
