"use client";

import { useEffect, useState, useCallback, type CSSProperties } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, MessageCircle, ArrowRight, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

const SLIDES = [
  {
    src: "/images/slide-aerial.jpg",
    title: "Aerial View",
    caption: "Sprawling green acres of private farmland",
  },
  {
    src: "/images/slide-night-pool.jpg",
    title: "Night Pool",
    caption: "Poolside evenings under starlit skies",
  },
  {
    src: "/images/slide-aerial2.jpg",
    title: "Garden Estate",
    caption: "Manicured gardens as far as the eye can see",
  },
  {
    src: "/images/slide-bedroom.jpg",
    title: "Cozy Bedrooms",
    caption: "Restful rooms that open to nature",
  },
  {
    src: "/images/slide-foosball.jpg",
    title: "Game Lounge",
    caption: "Indoor games for unforgettable nights in",
  },
  {
    src: "/images/property-aerial.jpg",
    title: "The Property",
    caption: "Your private escape, end to end",
  },
];

const WHATSAPP_URL =
  "https://wa.me/923361111669?text=Hello%20Crystal%20Farm%20House%2C%20I%27d%20like%20to%20enquire%20about%20availability";

export function Hero() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = useCallback((next: number, dir = 1) => {
    setDirection(dir);
    setIndex((next + SLIDES.length) % SLIDES.length);
  }, []);

  const next = useCallback(() => go(index + 1, 1), [go, index]);
  const prev = useCallback(() => go(index - 1, -1), [go, index]);

  useEffect(() => {
    const t = setInterval(() => go(index + 1, 1), 6000);
    return () => clearInterval(t);
  }, [index, go]);

  // Heading — two centered lines.
  // Line 1: "Escape to Nature," (white)
  // Line 2: "Discover Crystal Farm House" (yellow)
  const line1Words = [
    { text: "Escape" },
    { text: "to" },
    { text: "Nature," },
  ];
  const line2Words = [
    { text: "Discover", highlight: true },
    { text: "Crystal", highlight: true },
    { text: "Farm", highlight: true },
    { text: "House", highlight: true },
  ];

  return (
    <section
      id="home"
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-[#1a3d1a]"
    >
      {/* Slider */}
      <div className="absolute inset-0">
        <AnimatePresence custom={direction} mode="sync">
          <motion.div
            key={index}
            custom={direction}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{
              opacity: { duration: 1.4, ease: "easeInOut" },
              scale: { duration: 6, ease: "easeOut" },
            }}
            className="absolute inset-0"
          >
            { }
            <img
              src={SLIDES[index].src}
              alt={SLIDES[index].title}
              className="h-full w-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Layered overlays for legibility (centered layout — symmetric vignette) */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/75" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.25),transparent_70%)]" />
        <div className="absolute inset-0 mix-blend-overlay opacity-25 bg-[radial-gradient(circle_at_50%_40%,rgba(151,188,98,0.6),transparent_65%)]" />
      </div>

      {/* Content — centered */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#ffe27a]/40 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-[#fff3b0] backdrop-blur-sm"
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#ffe27a] animate-pulse" />
          Private Farmhouse Retreat
        </motion.div>

        {/* Heading — two centered lines, each word slides in (replacement) and floats.
            Line 1: "Escape to Nature," · Line 2: "Discover Crystal Farm House" */}
        <h1 className="font-serif text-[1.6rem] leading-[1.15] sm:text-4xl md:text-6xl lg:text-7xl xl:text-[5rem] font-bold tracking-tight">
          <FloodLine words={line1Words} delay={0.35} />
          <FloodLine words={line2Words} delay={0.8} />
        </h1>

        {/* Subtext — 4 line breaks */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.9 }}
          className="mt-7 max-w-2xl text-base sm:text-lg text-white/85 leading-relaxed"
        >
          <p>Your private sanctuary of lush gardens,</p>
          <p>sparkling pools, and unforgettable moments.</p>
          <p>Perfect for family getaways, celebrations,</p>
          <p>and serene retreats.</p>
        </motion.div>

        {/* CTAs — stacked vertically (View Packages UP, Book via WhatsApp DOWN) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.15, duration: 0.9 }}
          className="mt-8 flex flex-col items-center gap-3 sm:flex-col sm:gap-3"
        >
          <a
            href="#packages"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#faf6ec] px-8 py-3.5 text-sm font-semibold text-[#2c5f2d] shadow-xl shadow-black/20 transition-all duration-300 hover:bg-white hover:gap-3 hover:-translate-y-0.5 w-full sm:w-auto"
          >
            View Packages
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 py-3.5 text-sm font-semibold text-white shadow-xl shadow-[#25D366]/30 transition-all duration-300 hover:bg-[#1ebe5d] hover:-translate-y-0.5 w-full sm:w-auto"
          >
            <MessageCircle className="h-4 w-4" />
            Book via WhatsApp
          </a>
        </motion.div>

        {/* Location pill — centered */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.6, duration: 0.8 }}
          className="mt-8 flex items-center justify-center gap-2 text-xs text-white/70"
        >
          <MapPin className="h-4 w-4 text-[#ffe27a]" />
          Nestled among rolling green acres — far from the city, close to nature
        </motion.div>
      </div>

      {/* Slider controls — bottom right */}
      <div className="absolute bottom-8 right-4 sm:right-6 lg:right-10 z-20 flex items-center gap-3">
        <button
          onClick={prev}
          aria-label="Previous slide"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/25"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={next}
          aria-label="Next slide"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/25"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Slide dots + caption — bottom left */}
      <div className="absolute bottom-8 left-4 sm:left-6 lg:left-10 z-20 flex flex-col gap-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.5 }}
            className="hidden sm:block max-w-[18rem] rounded-xl border border-white/15 bg-black/30 px-4 py-2.5 backdrop-blur-md"
          >
            <p className="text-xs uppercase tracking-widest text-[#97bc62] font-semibold">
              {SLIDES[index].title}
            </p>
            <p className="text-sm text-white/85">{SLIDES[index].caption}</p>
          </motion.div>
        </AnimatePresence>
        <div className="flex items-center gap-2">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i, i > index ? 1 : -1)}
              aria-label={`Go to slide ${i + 1}`}
              className={cn(
                "h-1.5 rounded-full transition-all duration-500",
                i === index
                  ? "w-8 bg-[#97bc62]"
                  : "w-2.5 bg-white/40 hover:bg-white/70"
              )}
            />
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.4, duration: 1 }}
        className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 lg:block"
      >
        <div className="flex flex-col items-center gap-2 text-white/60">
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <div className="h-9 w-5 rounded-full border border-white/40 p-1">
            <motion.span
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="block h-1.5 w-1.5 rounded-full bg-[#97bc62]"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* Replacement + float animation:
   - Entrance: each word slides UP to "replace" the empty space, with a blur-to-sharp
     transition (staggered). Like words slotting into place one by one.
   - Continuous: after settling, every word gently floats up and down on its own
     staggered loop — a fast, breathing motion.
   - Highlighted words ("Crystal Farm House") use a dark yellow shine. */
type HeadingWord = { text: string; highlight?: boolean };

function FloodLine({
  words,
  delay = 0,
}: {
  words: HeadingWord[];
  delay?: number;
  className?: string;
}) {
  return (
    <span className="block">
      {words.map((word, wi) => {
        // Stagger the continuous float so words don't bob in sync.
        // Fast floating: shorter duration + smaller delay steps.
        const floatDelay = (wi * 0.18).toFixed(2);
        const floatDuration = (1.6 + (wi % 3) * 0.3).toFixed(2);
        // Wave shine: stagger the shine delay per word so the shimmer
        // travels across words like a continuous wave.
        const shineDelay = (wi * 0.35).toFixed(2);
        // Line 1 (no highlight) = white; Line 2 (highlight) = brand color #f5b642
        const shineClass = word.highlight ? "word-shine-brand" : "word-shine";
        return (
          <span
            key={`${word.text}-${wi}`}
            className="inline-block overflow-visible align-bottom mr-[0.28em] relative"
          >
            <motion.span
              initial={{ y: "100%", opacity: 0, filter: "blur(8px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              transition={{
                delay: delay + wi * 0.1,
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`${shineClass} inline-block word-float`}
              style={{
                animationDelay: `${shineDelay}s, ${floatDelay}s`,
                animationDuration: `2s, ${floatDuration}s`,
              } as CSSProperties}
            >
              {word.text}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}
