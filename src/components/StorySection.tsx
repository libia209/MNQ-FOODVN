"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import siteData from "@/data/site.json";
import InteractiveKeyword from "./InteractiveKeyword";
import type { Locale } from "./Navbar";

function AnimatedCounter({
  target,
  suffix,
}: {
  target: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1200;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

export default function StorySection({ locale }: { locale: Locale }) {
  const story = siteData.story[locale];

  return (
    <section
      id="story"
      className="py-16 md:py-24 bg-ivory bg-paper-grain border-b border-terracotta/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Editorial Storytelling */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 max-w-3xl"
          >
            <p className="text-xs uppercase tracking-[0.22em] text-terracotta font-semibold mb-3">
              {story.eyebrow}
            </p>
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-ink leading-tight mb-6">
              {story.heading}
            </h2>
            <p className="font-editorial text-lg sm:text-xl text-ceramic leading-relaxed mb-6 border-l-2 border-hoian-gold pl-5 italic">
              {story.lead}
            </p>

            <div className="space-y-5 text-ink-muted leading-relaxed text-base sm:text-[17px]">
              {locale === "vi" ? (
                <p className="editorial-dropcap">
                  Trên dải đất hình chữ S, mỗi vùng miền chưng cất khí hậu, thổ nhưỡng và tập quán thành một ngôn ngữ vị giác riêng biệt. Triết lý{" "}
                  <InteractiveKeyword
                    term="Âm Dương – Ngũ Hành"
                    category="Triết lý ẩm thực"
                    explanation="Nguyên lý cân bằng tính hàn – nhiệt của nguyên liệu và hài hòa 5 sắc (trắng, xanh, đen, đỏ, vàng) – 5 vị (mặn, chua, đắng, cay, ngọt) trong mâm cơm Việt."
                  />{" "}
                  không nằm trong sách vở mà hiện hữu ngay trong cách người Việt phối gia vị để nuôi dưỡng thân tâm.
                </p>
              ) : (
                <p className="editorial-dropcap">
                  Across Vietnam, climate, soil, and history distill into three distinct culinary dialects. The philosophy of{" "}
                  <InteractiveKeyword
                    term="Yin-Yang & Five Elements"
                    category="Culinary Philosophy"
                    explanation="The living principle of balancing cooling and warming ingredients alongside five colors and five flavors (salty, sour, bitter, spicy, sweet) in every meal."
                  />{" "}
                  lives not in textbooks, but in everyday kitchens to nourish both body and spirit.
                </p>
              )}
              <p>{story.paragraphs[1]}</p>
            </div>
          </motion.div>

          {/* Infographic Data Counters */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {story.counters.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-coconut/80 border border-terracotta/15 p-5 sm:p-6 rounded-sm flex items-start gap-4"
              >
                <div className="font-serif font-bold text-3xl sm:text-4xl text-terracotta shrink-0 min-w-[105px]">
                  <AnimatedCounter target={item.value} suffix={item.suffix} />
                </div>
                <div>
                  <h3 className="font-semibold text-ink text-base mb-1">
                    {item.label}
                  </h3>
                  <p className="text-sm text-ink-muted leading-snug">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
