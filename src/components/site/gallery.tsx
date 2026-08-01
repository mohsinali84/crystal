"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Shot = { src: string; alt: string; caption: string; span?: "wide" | "tall" | "normal" };

const SHOTS: Shot[] = [
  {
    src: "/images/slide-aerial.jpg",
    alt: "Aerial view of the property",
    caption: "Aerial View",
    span: "wide",
  },
  {
    src: "/images/slide-night-pool.jpg",
    alt: "Pool lit up at night",
    caption: "Night Pool",
    span: "tall",
  },
  {
    src: "/images/slide-bedroom.jpg",
    alt: "Bedroom interior",
    caption: "Bedroom",
    span: "normal",
  },
  {
    src: "/images/slide-foosball.jpg",
    alt: "Foosball game lounge",
    caption: "Games Lounge",
    span: "normal",
  },
  {
    src: "/images/slide-aerial2.jpg",
    alt: "Garden estate aerial",
    caption: "Garden Estate",
    span: "wide",
  },
  {
    src: "/images/night-view.jpg",
    alt: "Property at night",
    caption: "Night View",
    span: "normal",
  },
  {
    src: "/images/property-aerial.jpg",
    alt: "The whole property",
    caption: "The Property",
    span: "tall",
  },
  {
    src: "/images/extra-view.jpeg",
    alt: "Lush green grounds",
    caption: "Green Grounds",
    span: "normal",
  },
];

export function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const openAt = (i: number) => setLightbox(i);
  const close = () => setLightbox(null);
  const step = (dir: number) =>
    setLightbox((cur) =>
      cur === null ? cur : (cur + dir + SHOTS.length) % SHOTS.length
    );

  return (
    <section
      id="gallery"
      className="relative bg-[#faf6ec] py-24 sm:py-28 grain-bg"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="leaf-divider text-xs uppercase tracking-[0.3em] font-semibold mb-4 inline-flex text-[#2c5f2d]">
            Gallery
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a3d1a] mt-3">
            A glimpse of the good life
          </h2>
          <p className="mt-5 text-[#3a4226] leading-relaxed">
            From sunrise on the lawns to candle-lit dinners by the pool — every
            moment at Crystal Farm House looks like a postcard. Tap any photo to
            view it full size.
          </p>
        </div>

        <div className="mt-14 grid auto-rows-[200px] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {SHOTS.map((shot, i) => (
            <motion.button
              key={`${shot.src}-${i}`}
              type="button"
              onClick={() => openAt(i)}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: (i % 4) * 0.06, duration: 0.55 }}
              className={cn(
                "group relative overflow-hidden rounded-2xl shadow-md ring-1 ring-[#e0d6bc] focus:outline-none focus:ring-2 focus:ring-[#2c5f2d]",
                shot.span === "wide" && "sm:col-span-2",
                shot.span === "tall" && "row-span-2"
              )}
            >
              { }
              <img
                src={shot.src}
                alt={shot.alt}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute bottom-0 left-0 p-4 text-left translate-y-1 opacity-90 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <p className="text-xs uppercase tracking-widest text-[#cfe2a3] font-semibold">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="text-sm font-medium text-white">{shot.caption}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close gallery"
              className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              aria-label="Previous photo"
              className="absolute left-4 sm:left-8 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <motion.div
              key={lightbox}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="relative max-h-[85vh] max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              { }
              <img
                src={SHOTS[lightbox].src}
                alt={SHOTS[lightbox].alt}
                className="max-h-[78vh] w-auto rounded-2xl object-contain shadow-2xl"
              />
              <div className="mt-4 text-center">
                <p className="font-serif text-lg text-white">
                  {SHOTS[lightbox].caption}
                </p>
                <p className="text-xs text-white/60 mt-1">
                  {lightbox + 1} / {SHOTS.length}
                </p>
              </div>
            </motion.div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              aria-label="Next photo"
              className="absolute right-4 sm:right-8 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
