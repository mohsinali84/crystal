"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

const VIDEO_ID = "5Y4KUZhoZPY";
// Thumbnail image from YouTube
const THUMBNAIL = `https://img.youtube.com/vi/${VIDEO_ID}/maxresdefault.jpg`;
// Embed URL without autoplay (initial load — shows thumbnail)
const EMBED_PAUSED = `https://www.youtube.com/embed/${VIDEO_ID}?rel=0&modestbranding=1&controls=1`;
// Embed URL with autoplay (used when play button is clicked)
const EMBED_PLAYING = `https://www.youtube.com/embed/${VIDEO_ID}?rel=0&modestbranding=1&controls=1&autoplay=1`;

export function VideoSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section
      id="video"
      className="relative bg-gradient-to-b from-[#1a3d1a] to-[#0f2410] py-24 sm:py-28 overflow-hidden"
    >
      {/* Decorative blurred orbs */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#97bc62]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#f5b800]/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] font-semibold mb-3 text-[#ffe066]">
            <span className="h-px w-8 bg-[#97bc62]" />
            Watch Now
            <span className="h-px w-8 bg-[#97bc62]" />
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight"
          >
            <span className="text-white">Experience </span>
            <span className="word-shine-darkyellow inline-block">Crystal Farm</span>
            <span className="text-white"> in Motion</span>
          </motion.h2>
          <p className="mt-5 text-[#cfe2a3] leading-relaxed text-sm sm:text-lg max-w-2xl mx-auto">
            Take a virtual tour of our farmhouse — lush green lawns, sparkling
            pools, cozy bedrooms, and the warm ambiance that makes every moment
            unforgettable.
          </p>
        </div>

        {/* Big video player */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-12 max-w-5xl"
        >
          {/* Decorative frame border */}
          <div className="absolute -inset-2 sm:-inset-3 rounded-2xl bg-gradient-to-r from-[#f5b800]/30 via-[#97bc62]/30 to-[#f5b800]/30 blur-sm" />

          {/* Video container — 16:9 aspect ratio, big size */}
          <div className="relative aspect-video w-full overflow-hidden rounded-xl border-4 border-[#b8860b] bg-black shadow-2xl">
            {playing ? (
              // When playing: show the YouTube iframe with autoplay
              <iframe
                className="absolute inset-0 h-full w-full"
                src={EMBED_PLAYING}
                title="Crystal Farm House — Experience in Motion"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            ) : (
              // When not playing: show thumbnail + play button overlay
              <>
                {/* Thumbnail background */}
                { }
                <img
                  src={THUMBNAIL}
                  alt="Crystal Farm House video thumbnail"
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                />
                {/* Dark gradient overlay for contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/40" />

                {/* Play button — click to start video inline */}
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  aria-label="Play video"
                  className="group absolute inset-0 flex items-center justify-center"
                >
                  <span className="blink-pulse inline-flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-white text-[#b8860b] shadow-2xl ring-4 ring-[#b8860b] transition-transform duration-300 group-hover:scale-110">
                    <Play className="h-9 w-9 sm:h-11 sm:w-11 fill-current" />
                  </span>
                </button>
              </>
            )}
          </div>

          {/* Play button badge — decorative, top-left corner (blinking, white + yellow outline) */}
          {!playing && (
            <div className="blink-pulse absolute -top-4 -left-4 hidden sm:flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#b8860b] shadow-xl ring-2 ring-[#b8860b]">
              <Play className="h-5 w-5 fill-current" />
            </div>
          )}
        </motion.div>

        {/* Subtle caption */}
        <p className="mt-6 text-center text-xs text-[#cfe2a3]/60 uppercase tracking-[0.2em]">
          {playing ? "▶ Now playing..." : "▶ Tap play to watch the full video"}
        </p>
      </div>
    </section>
  );
}
