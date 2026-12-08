"use client";

import { useState, useEffect } from "react";
import { Menu, X, Globe } from "lucide-react";
import siteData from "@/data/site.json";

export type Locale = "vi" | "en";

interface NavbarProps {
  locale: Locale;
  onToggleLocale: () => void;
}

export default function Navbar({ locale, onToggleLocale }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  const brand = siteData.brand[locale];
  const navItems = siteData.nav[locale];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      // Scroll Spy
      const scrollPos = window.scrollY + 140;
      let current = "";
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [navItems]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-ivory/95 backdrop-blur-md border-b border-terracotta/15 shadow-sm"
          : "bg-gradient-to-b from-ink/65 to-transparent"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between"
      >
        <a
          href="#top"
          className="flex flex-col group focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded"
        >
          <span
            className={`font-serif font-bold text-lg md:text-xl tracking-tight transition-colors ${
              scrolled ? "text-ceramic" : "text-ivory"
            }`}
          >
            {brand.title}
          </span>
          <span
            className={`text-[11px] uppercase tracking-[0.18em] transition-colors ${
              scrolled ? "text-ink-muted" : "text-ivory/80"
            }`}
          >
            {brand.subtitle}
          </span>
        </a>

        {/* Desktop Links with Scroll Spy */}
        <div className="hidden md:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-1 text-sm font-medium tracking-wide transition-colors ${
                  scrolled
                    ? isActive
                      ? "text-terracotta font-semibold"
                      : "text-ink hover:text-terracotta"
                    : isActive
                    ? "text-hoian-gold font-semibold"
                    : "text-ivory/90 hover:text-hoian-gold"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full ${
                      scrolled ? "bg-terracotta" : "bg-hoian-gold"
                    }`}
                  />
                )}
              </a>
            );
          })}

          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={
              locale === "vi" ? "Switch to English" : "Chuyển sang Tiếng Việt"
            }
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider border transition-all ${
              scrolled
                ? "border-terracotta/40 text-ceramic hover:bg-terracotta hover:text-ivory"
                : "border-ivory/50 text-ivory hover:bg-ivory hover:text-ink"
            }`}
          >
            <Globe className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{locale === "vi" ? "VI / EN" : "EN / VI"}</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={
              locale === "vi" ? "Switch to English" : "Chuyển sang Tiếng Việt"
            }
            className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${
              scrolled
                ? "border-terracotta/40 text-ceramic"
                : "border-ivory/50 text-ivory"
            }`}
          >
            {locale.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className={`p-2 rounded-md ${
              scrolled ? "text-ink" : "text-ivory"
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-ivory border-b border-terracotta/20 px-6 py-4 space-y-3 shadow-lg">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`block py-2 text-base font-medium border-b border-coconut last:border-none ${
                  isActive ? "text-terracotta font-semibold" : "text-ink"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
}
