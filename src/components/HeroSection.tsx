"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown } from "lucide-react";
import siteData from "@/data/site.json";
import type { Locale } from "./Navbar";

interface HeroSectionProps {
  locale: Locale;
}

export default function HeroSection({ locale }: HeroSectionProps) {
  const hero = siteData.hero[locale];
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % hero.slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [hero.slides.length]);

  const currentSlide = hero.slides[activeSlide];

  return (
    <section
      id="top"
      className="relative min-h-[92vh] md:min-h-screen flex items-end pb-16 md:pb-24 pt-28 overflow-hidden bg-indigo"
    >
      {/* Slow-motion Ken Burns Panorama Slideshow */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide.src}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img
            src={currentSlide.src}
            alt={currentSlide.caption}
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* Editorial Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/45 to-ink/30"
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <p className="inline-block text-xs sm:text-sm uppercase tracking-[0.25em] text-hoian-gold font-semibold mb-4 border-l-2 border-hoian-gold pl-3">
            {hero.kicker}
          </p>

          <h1 className="font-serif font-bold text-3xl sm:text-5xl lg:text-6xl text-ivory leading-[1.15] tracking-tight mb-5">
            {hero.slogan}
          </h1>

          <p className="font-editorial text-base sm:text-xl text-ivory/90 leading-relaxed mb-8 max-w-2xl">
            {hero.subheader}
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#story"
              className="group inline-flex items-center gap-3 px-7 py-3.5 bg-terracotta hover:bg-ceramic text-ivory font-medium text-sm sm:text-base tracking-wide rounded-sm border border-hoian-gold/30 transition-all duration-300 shadow-lg hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-hoian-gold"
            >
              <span>{hero.cta}</span>
              <ArrowDown
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-1"
                aria-hidden="true"
              />
            </a>

            {/* Slide Indicators */}
            <div className="flex items-center gap-2.5" role="tablist" aria-label="Hero slides">
              {hero.slides.map((slide, idx) => (
                <button
                  key={slide.src}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeSlide}
                  aria-label={`Slide ${idx + 1}: ${slide.caption}`}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeSlide
                      ? "w-8 bg-hoian-gold"
                      : "w-3 bg-ivory/40 hover:bg-ivory/70"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Caption bar */}
        <div className="mt-10 pt-4 border-t border-ivory/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-ivory/75">
          <p className="italic">{currentSlide.caption}</p>
          <span className="uppercase tracking-[0.2em] text-ivory/60">
            {siteData.brand[locale].edition}
          </span>
        </div>
      </div>
    </section>
  );
}
