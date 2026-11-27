"use client";

import { useState } from "react";
import Navbar, { type Locale } from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StorySection from "@/components/StorySection";
import CulturalPillars from "@/components/CulturalPillars";
import InteractiveMapSection from "@/components/InteractiveMapSection";
import StoriesAndSoundscape from "@/components/StoriesAndSoundscape";
import ExperienceAndFooter from "@/components/ExperienceAndFooter";

export default function HomePage() {
  const [locale, setLocale] = useState<Locale>("vi");

  const toggleLocale = () => {
    setLocale((prev) => (prev === "vi" ? "en" : "vi"));
  };

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-ink">
      <Navbar locale={locale} onToggleLocale={toggleLocale} />
      <main className="flex-1">
        <HeroSection locale={locale} />
        <StorySection locale={locale} />
        <CulturalPillars locale={locale} />
        <InteractiveMapSection locale={locale} />
        <StoriesAndSoundscape locale={locale} />
        <ExperienceAndFooter locale={locale} />
      </main>
    </div>
  );
}
