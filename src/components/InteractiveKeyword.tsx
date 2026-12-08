"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, X } from "lucide-react";

interface InteractiveKeywordProps {
  term: string;
  explanation: string;
  category?: string;
}

export default function InteractiveKeyword({
  term,
  explanation,
  category,
}: InteractiveKeywordProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  return (
    <span ref={wrapperRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="font-medium text-terracotta border-b border-dashed border-terracotta hover:bg-terracotta/10 px-0.5 rounded-t-sm transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
      >
        {term}
      </button>

      <AnimatePresence>
        {open && (
          <motion.span
            role="dialog"
            aria-label={term}
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="block sm:absolute z-40 left-0 top-full mt-2 w-72 sm:w-80 p-4 bg-ink text-ivory rounded-sm shadow-xl border border-hoian-gold/40 text-left not-italic font-sans"
          >
            <span className="flex items-start justify-between gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-hoian-gold font-semibold">
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                {category || "Thuật ngữ di sản"}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close explanation"
                className="text-ivory/70 hover:text-ivory p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
            <span className="block font-serif font-bold text-sm text-ivory mb-1">
              {term}
            </span>
            <span className="block text-xs text-ivory/85 leading-relaxed">
              {explanation}
            </span>
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
