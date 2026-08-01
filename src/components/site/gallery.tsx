"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

type Shot = { src: string; alt: string; caption: string };

const SHOTS: Shot[] = [
  { src: "/images/slide-aerial.jpg", alt: "Aerial view of the property", caption: "Aerial View" },
  { src: "/images/slide-night-pool.jpg", alt: "Pool lit up at night", caption: "Night Pool" },
  { src: "/images/slide-bedroom.jpg", alt: "Bedroom interior", caption: "Bedroom" },
  { src: "/images/slide-foosball.jpg", alt: "Foosball game lounge", caption: "Games Lounge" },
  { src: "/images/slide-aerial2.jpg", alt: "Garden estate aerial", caption: "Garden Estate" },
  { src: "/images/night-view.jpg", alt: "Property at night", caption: "Night View" },
  { src: "/images/property-aerial.jpg", alt: "The whole property", caption: "The Property" },
  { src: "/images/extra-view.jpeg", alt: "Lush green grounds", caption: "Green Grounds" },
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
      className="relative bg-[#faf6ec] py-24 sm:py-28 grain-bg overflow-hidden"
    >
      {/* Decorative blurred orbs */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#97bc62]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#f5b800]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] font-semibold mb-3 text-[#2c5f2d]">
            <span className="h-px w-8 bg-[#97bc62]" />
            Gallery
            <span className="h-px w-8 bg-[#97bc62]" />
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a3d1a] leading-tight mt-3">
            A glimpse of the{" "}
            <span className="text-[#f5b800]">good life</span>
          </h2>
          <p className="mt-5 text-[#3a4226] leading-relaxed text-sm sm:text-base">
            From sunrise on the lawns to candle-lit dinners by the pool — every
            moment at Crystal Farm House looks like a postcard. Tap any photo to
            view it full size.
          </p>
        </div>

        {/* Uniform SQUARE grid — all images are perfect squares (aspect-square),
            sharp corners, consistent gap. */}
        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {SHOTS.map((shot, i) => (
            <motion.button
              key={`${shot.src}-${i}`}
              type="button"
              onClick={() => openAt(i)}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: (i % 4) * 0.08, duration: 0.5 }}
              className="group relative aspect-square overflow-hidden rounded-none shadow-md ring-1 ring-[#e0d6bc] focus:outline-none focus:ring-2 focus:ring-[#2c5f2d] transition-shadow hover:shadow-xl"
            >
              { }
              <img
                src={shot.src}
                alt={shot.alt}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/0 to-black/0 opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
              {/* Corner accent line — top-left */}
              <div className="absolute top-3 left-3 h-6 w-6 border-t-2 border-l-2 border-[#f5b800]/0 group-hover:border-[#f5b800]/80 transition-all duration-300" />
              {/* Corner accent line — bottom-right */}
              <div className="absolute bottom-3 right-3 h-6 w-6 border-b-2 border-r-2 border-[#f5b800]/0 group-hover:border-[#f5b800]/80 transition-all duration-300" />
              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-4 text-left translate-y-1 opacity-90 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <p className="text-[10px] uppercase tracking-widest text-[#f5b800] font-semibold">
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
              className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-none bg-white/10 text-white hover:bg-white/25 transition-colors"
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
              className="absolute left-4 sm:left-8 inline-flex h-12 w-12 items-center justify-center rounded-none bg-white/10 text-white hover:bg-white/25 transition-colors"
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
                className="max-h-[78vh] w-auto rounded-none object-contain shadow-2xl"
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
              className="absolute right-4 sm:right-8 inline-flex h-12 w-12 items-center justify-center rounded-none bg-white/10 text-white hover:bg-white/25 transition-colors"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
