"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

type Shape = "arch" | "hex" | "blob" | "leaf" | "circle" | "square";
type Shot = { src: string; alt: string; caption: string; shape: Shape };

// Creative mixed shapes — arch, hexagon, blob, leaf, circle, square.
// Each image gets a unique artistic shape for a fresh magazine look.
const SHOTS: Shot[] = [
  { src: "/images/slide-aerial.jpg", alt: "Aerial view of the property", caption: "Aerial View", shape: "arch" },
  { src: "/images/slide-night-pool.jpg", alt: "Pool lit up at night", caption: "Night Pool", shape: "hex" },
  { src: "/images/slide-bedroom.jpg", alt: "Bedroom interior", caption: "Bedroom", shape: "blob" },
  { src: "/images/slide-foosball.jpg", alt: "Foosball game lounge", caption: "Games Lounge", shape: "circle" },
  { src: "/images/slide-aerial2.jpg", alt: "Garden estate aerial", caption: "Garden Estate", shape: "leaf" },
  { src: "/images/night-view.jpg", alt: "Property at night", caption: "Night View", shape: "square" },
  { src: "/images/property-aerial.jpg", alt: "The whole property", caption: "The Property", shape: "arch" },
  { src: "/images/extra-view.jpeg", alt: "Lush green grounds", caption: "Green Grounds", shape: "blob" },
];

const SHAPE_CLASS: Record<Shape, string> = {
  arch: "shape-arch",
  hex: "shape-hex",
  blob: "shape-blob",
  leaf: "shape-leaf",
  circle: "rounded-full",
  square: "rounded-none",
};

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

        {/* Creative mixed-shape gallery — each image has a unique artistic shape:
            arch, hexagon, blob, leaf, circle, square. Centered flex wrap layout
            so shapes can have their own breathing room. */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-5 sm:gap-8">
          {SHOTS.map((shot, i) => {
            // Alternate sizes for visual rhythm
            const sizeClass =
              i % 3 === 0
                ? "h-52 w-52 sm:h-64 sm:w-64"
                : i % 3 === 1
                ? "h-44 w-44 sm:h-56 sm:w-56"
                : "h-48 w-48 sm:h-60 sm:w-60";

            return (
              <motion.button
                key={`${shot.src}-${i}`}
                type="button"
                onClick={() => openAt(i)}
                initial={{ opacity: 0, scale: 0.8, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: (i % 4) * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? 2 : -2 }}
                className={`group relative overflow-hidden shadow-lg ring-1 ring-[#e0d6bc] focus:outline-none focus:ring-2 focus:ring-[#2c5f2d] transition-shadow hover:shadow-2xl ${SHAPE_CLASS[shot.shape]} ${sizeClass}`}
              >
                { }
                <img
                  src={shot.src}
                  alt={shot.alt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-70 transition-opacity duration-300 group-hover:opacity-90" />
                {/* Center caption on hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="rounded-full bg-black/50 px-3 py-1.5 text-center backdrop-blur-sm">
                    <p className="text-[9px] uppercase tracking-widest text-[#f5b800] font-bold">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <p className="text-xs font-medium text-white leading-tight">{shot.caption}</p>
                  </div>
                </div>
                {/* Shape label — bottom corner on hover */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="rounded-full bg-[#f5b800]/90 px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider text-[#1a3d1a]">
                    {shot.shape}
                  </span>
                </div>
              </motion.button>
            );
          })}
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
              className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors"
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
              className="absolute left-4 sm:left-8 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors"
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
              className="absolute right-4 sm:right-8 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
