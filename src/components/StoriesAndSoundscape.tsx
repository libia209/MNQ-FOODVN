"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, Square, Volume2, MapPin } from "lucide-react";
import storiesData from "@/data/stories.json";
import type { Locale } from "./Navbar";

export default function StoriesAndSoundscape({ locale }: { locale: Locale }) {
  const section = storiesData.section[locale];
  const [playingId, setPlayingId] = useState<string | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const stopTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopSound = () => {
    if (stopTimerRef.current) clearTimeout(stopTimerRef.current);
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setPlayingId(null);
  };

  useEffect(() => {
    return () => stopSound();
  }, []);

  const playSoundscape = (sound: (typeof storiesData.soundscapes)[number]) => {
    if (playingId === sound.id) {
      stopSound();
      return;
    }
    stopSound();

    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioContextClass) return;

    const ctx = new AudioContextClass();
    audioCtxRef.current = ctx;
    setPlayingId(sound.id);

    if (sound.type === "melody") {
      // Warm pentatonic night call chime
      const notes = [293.66, 329.63, 392.0, 440.0, 329.63];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        const start = ctx.currentTime + idx * 0.45;
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.12, start + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.42);
        osc.connect(gain).connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.45);
      });
    } else if (sound.type === "clapper") {
      // Bai Choi wooden clapper rhythm
      const triggerClap = () => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(780, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.06);
        gain.gain.setValueAtTime(0.18, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
        osc.connect(gain).connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.09);
      };
      triggerClap();
      intervalRef.current = setInterval(triggerClap, 380);
    } else if (sound.type === "waves") {
      // Gentle filtered noise simulating My Khe surf
      const bufferSize = ctx.sampleRate * 4;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 380;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.02, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.14, ctx.currentTime + 2);
      gain.gain.linearRampToValueAtTime(0.03, ctx.currentTime + 4);

      noise.connect(filter).connect(gain).connect(ctx.destination);
      noise.start();
    } else {
      // Crisp rice paper snap
      const bufferSize = ctx.sampleRate * 0.25;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.03));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 1800;
      const gain = ctx.createGain();
      gain.gain.value = 0.3;
      noise.connect(filter).connect(gain).connect(ctx.destination);
      noise.start();
    }

    stopTimerRef.current = setTimeout(() => {
      stopSound();
    }, 4500);
  };

  return (
    <section
      id="stories"
      className="py-20 md:py-28 bg-coconut/60 border-b border-terracotta/15"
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

        {/* Artisan Spotlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {storiesData.artisans.map((artisan, idx) => {
            const content = artisan[locale];
            return (
              <motion.article
                key={artisan.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-ivory border border-terracotta/15 rounded-sm overflow-hidden flex flex-col"
              >
                <div className="h-56 overflow-hidden bg-indigo">
                  <img
                    src={artisan.image}
                    alt={content.name}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.16em] text-terracotta font-semibold mb-2">
                      <MapPin className="w-3 h-3" aria-hidden="true" />
                      {content.location}
                    </span>
                    <h3 className="font-serif font-bold text-xl text-ink mb-3">
                      {content.name}
                    </h3>
                    <blockquote className="font-editorial italic text-sm text-ceramic border-l-2 border-hoian-gold pl-3 mb-3">
                      {content.quote}
                    </blockquote>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {content.story}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Audio / Visual Soundscape */}
        <div className="bg-indigo text-ivory p-6 sm:p-8 rounded-sm border border-hoian-gold/25">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-hoian-gold font-semibold mb-1">
                {locale === "vi"
                  ? "Thư viện âm thanh di sản"
                  : "Heritage Soundscape"}
              </p>
              <h3 className="font-serif font-bold text-2xl">
                {locale === "vi"
                  ? "Lắng nghe nhịp thở Xứ Quảng"
                  : "Listen to the Living Sounds of Quang Land"}
              </h3>
            </div>
            <Volume2 className="w-6 h-6 text-hoian-gold shrink-0" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {storiesData.soundscapes.map((sound) => {
              const content = sound[locale];
              const isPlaying = playingId === sound.id;
              return (
                <button
                  key={sound.id}
                  type="button"
                  onClick={() => playSoundscape(sound)}
                  aria-pressed={isPlaying}
                  className={`text-left p-4 rounded-sm border transition-all flex flex-col justify-between ${
                    isPlaying
                      ? "bg-terracotta border-hoian-gold text-ivory"
                      : "bg-ivory/5 border-ivory/20 hover:bg-ivory/10 text-ivory"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-ivory/15">
                        {isPlaying ? (
                          <Square className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <Play className="w-3.5 h-3.5 ml-0.5" aria-hidden="true" />
                        )}
                      </span>
                      <span className="text-xs font-mono text-hoian-gold">
                        {sound.duration}
                      </span>
                    </div>
                    <h4 className="font-serif font-bold text-base mb-1">
                      {content.title}
                    </h4>
                    <p className="text-xs text-ivory/80 leading-relaxed">
                      {content.desc}
                    </p>
                  </div>

                  {isPlaying && (
                    <div className="mt-3 flex items-end gap-1 h-4" aria-hidden="true">
                      {[1, 2, 3, 4, 5].map((bar) => (
                        <motion.span
                          key={bar}
                          animate={{ height: ["25%", "100%", "40%"] }}
                          transition={{
                            repeat: Infinity,
                            duration: 0.6,
                            delay: bar * 0.1,
                          }}
                          className="w-1 bg-hoian-gold rounded-full"
                        />
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
