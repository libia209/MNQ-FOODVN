"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Building2,
  Mail,
  Send,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import experienceData from "@/data/experience.json";
import siteData from "@/data/site.json";
import type { Locale } from "./Navbar";
import type { DetailDrawerData } from "./DetailDrawer";

interface ExperienceAndFooterProps {
  locale: Locale;
  onSelectDetail: (data: DetailDrawerData) => void;
}

export default function ExperienceAndFooter({
  locale,
  onSelectDetail,
}: ExperienceAndFooterProps) {
  const section = experienceData.section[locale];
  const itinerary = experienceData.itinerary[locale];
  const directory = experienceData.directory[locale];
  const formText = experienceData.form[locale];

  const [activeDay, setActiveDay] = useState(0);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const [contribName, setContribName] = useState("");
  const [contribRegion, setContribRegion] = useState("");
  const [contribStory, setContribStory] = useState("");
  const [contribSent, setContribSent] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  const handleContribute = (e: FormEvent) => {
    e.preventDefault();
    if (!contribName.trim() || !contribStory.trim()) return;
    setContribSent(true);
    setContribName("");
    setContribRegion("");
    setContribStory("");
  };

  return (
    <>
      <section id="experience" className="py-16 md:py-24 bg-ivory">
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

          {/* 3-Day 2-Night Food Tour Itinerary (Clean Tabs) */}
          <div className="bg-coconut/75 border border-terracotta/20 rounded-sm p-6 sm:p-8 mb-14">
            <div className="flex items-center gap-2.5 text-terracotta mb-2">
              <Calendar className="w-5 h-5" aria-hidden="true" />
              <span className="text-xs uppercase tracking-[0.18em] font-semibold">
                {locale === "vi" ? "Gợi ý lịch trình 3N2Đ" : "3D2N Curated Itinerary"}
              </span>
            </div>
            <h3 className="font-serif font-bold text-2xl text-ink mb-6">
              {itinerary.title}
            </h3>

            <div
              role="tablist"
              aria-label={itinerary.title}
              className="flex flex-wrap gap-2 mb-6 border-b border-terracotta/20 pb-3"
            >
              {itinerary.days.map((day, idx) => (
                <button
                  key={day.day}
                  type="button"
                  role="tab"
                  aria-selected={activeDay === idx}
                  onClick={() => setActiveDay(idx)}
                  className={`px-4 py-2 text-sm font-semibold rounded-sm border transition-colors cursor-pointer ${
                    activeDay === idx
                      ? "bg-terracotta text-ivory border-terracotta shadow-sm"
                      : "bg-ivory text-ink border-terracotta/20 hover:border-terracotta/50"
                  }`}
                >
                  {day.day}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeDay}-${locale}`}
                role="tabpanel"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="bg-ivory border border-terracotta/15 p-5 sm:p-6 rounded-sm"
              >
                <p className="font-serif font-bold text-lg text-ceramic mb-4">
                  {itinerary.days[activeDay].day} · {itinerary.days[activeDay].theme}
                </p>
                <ul className="space-y-3 max-w-3xl">
                  {itinerary.days[activeDay].stops.map((stop) => (
                    <li
                      key={stop}
                      className="flex items-start gap-3 text-sm sm:text-base text-ink-muted leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 rounded-full bg-hoian-gold mt-2 shrink-0"
                      />
                      <span>{stop}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Heritage Directory (Progressive Disclosure Layer 1) */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <Building2 className="w-5 h-5 text-terracotta" aria-hidden="true" />
              <h3 className="font-serif font-bold text-2xl text-ink">
                {directory.title}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {directory.items.map((item) => {
                const openDirDrawer = () =>
                  onSelectDetail({
                    kind: "directory",
                    title: item.name,
                    tag: item.type,
                    image: item.image,
                    story: item.story,
                    location: item.location,
                    hours: item.hours,
                    mapsQuery: item.mapsQuery,
                  });

                return (
                  <article
                    key={item.name}
                    onClick={openDirDrawer}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openDirDrawer();
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    className="cursor-pointer group bg-coconut/50 border border-terracotta/15 rounded-sm overflow-hidden flex flex-col hover:border-terracotta/55 hover:-translate-y-1 hover:shadow-md transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
                  >
                    {item.image && (
                      <div className="h-40 w-full overflow-hidden bg-ink">
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <span className="inline-block text-[11px] uppercase tracking-[0.16em] text-terracotta font-semibold mb-1.5">
                          {item.type}
                        </span>
                        <h4 className="font-serif font-bold text-lg text-ink mb-1.5 leading-snug">
                          {item.name}
                        </h4>
                        <p className="text-sm text-ink-muted line-clamp-2">
                          {item.location} · {item.hours}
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
                );
              })}
            </div>
          </div>

          {/* Newsletter & Community Contribution Forms */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-ink text-ivory p-6 sm:p-8 rounded-sm">
              <div className="flex items-center gap-2 text-hoian-gold mb-2">
                <Mail className="w-5 h-5" aria-hidden="true" />
                <span className="text-xs uppercase tracking-[0.18em] font-semibold">
                  Newsletter
                </span>
              </div>
              <h3 className="font-serif font-bold text-2xl mb-2">
                {formText.newsletterTitle}
              </h3>
              <p className="text-sm text-ivory/80 leading-relaxed mb-6">
                {formText.newsletterDesc}
              </p>

              {subscribed ? (
                <div className="flex items-start gap-2.5 p-4 bg-ivory/10 border border-hoian-gold/40 rounded-sm text-sm text-hoian-gold">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{formText.subscribeSuccess}</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={formText.emailPlaceholder}
                    className="flex-1 px-4 py-3 rounded-sm bg-ivory text-ink text-sm placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-hoian-gold"
                  />
                  <button
                    type="submit"
                    className="px-5 py-3 bg-terracotta hover:bg-ceramic text-ivory text-sm font-semibold rounded-sm transition-colors shrink-0"
                  >
                    {formText.subscribeBtn}
                  </button>
                </form>
              )}
            </div>

            <div className="bg-coconut/80 border border-terracotta/20 p-6 sm:p-8 rounded-sm">
              <div className="flex items-center gap-2 text-terracotta mb-2">
                <Send className="w-4 h-4" aria-hidden="true" />
                <span className="text-xs uppercase tracking-[0.18em] font-semibold">
                  Community Archive
                </span>
              </div>
              <h3 className="font-serif font-bold text-2xl text-ink mb-2">
                {formText.contribTitle}
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed mb-5">
                {formText.contribDesc}
              </p>

              {contribSent ? (
                <div className="flex items-start gap-2.5 p-4 bg-ivory border border-terracotta/30 rounded-sm text-sm text-ceramic">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{formText.contribSuccess}</span>
                </div>
              ) : (
                <form onSubmit={handleContribute} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={contribName}
                      onChange={(e) => setContribName(e.target.value)}
                      placeholder={formText.namePlaceholder}
                      aria-label={formText.namePlaceholder}
                      className="px-3.5 py-2.5 rounded-sm bg-ivory border border-terracotta/20 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta"
                    />
                    <input
                      type="text"
                      value={contribRegion}
                      onChange={(e) => setContribRegion(e.target.value)}
                      placeholder={formText.regionPlaceholder}
                      aria-label={formText.regionPlaceholder}
                      className="px-3.5 py-2.5 rounded-sm bg-ivory border border-terracotta/20 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta"
                    />
                  </div>
                  <textarea
                    rows={3}
                    required
                    value={contribStory}
                    onChange={(e) => setContribStory(e.target.value)}
                    placeholder={formText.storyPlaceholder}
                    aria-label={formText.storyPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-sm bg-ivory border border-terracotta/20 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-terracotta hover:bg-ceramic text-ivory text-sm font-semibold rounded-sm transition-colors"
                  >
                    {formText.submitBtn}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-ink text-ivory/80 py-10 border-t border-hoian-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-sm">
          <div>
            <p className="font-serif font-bold text-lg text-ivory">
              {siteData.brand[locale].title}
            </p>
            <p className="text-xs text-ivory/65 mt-0.5">
              {siteData.brand[locale].edition}
            </p>
          </div>
          <p className="text-xs text-ivory/60">
            © {new Date().getFullYear()} {siteData.brand[locale].subtitle} · Quang Nam – Da Nang.
          </p>
        </div>
      </footer>
    </>
  );
}
