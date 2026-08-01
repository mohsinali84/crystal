"use client";

import { motion } from "framer-motion";
import { Sprout, Heart, Award, Users } from "lucide-react";

const STATS = [
  { value: "5★", label: "Guest rating", icon: Award },
  { value: "500+", label: "Happy guests", icon: Users },
  { value: "3 acres", label: "of greenery", icon: Sprout },
  { value: "100%", label: "Private estate", icon: Heart },
];

export function About() {
  return (
    <section
      id="about"
      className="relative bg-[#faf6ec] py-24 sm:py-28 grain-bg overflow-hidden"
    >
      {/* Decorative blurred orbs for warmth */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#97bc62]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#f5b800]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Equal 50/50 split — TEXT on LEFT, PICTURE on RIGHT. */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text content — LEFT column (left of the picture).
              Left-aligned, vertically centered with the picture. */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-center text-left"
          >
            <span className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] font-semibold mb-3 text-[#2c5f2d]">
              <span className="h-px w-8 bg-[#97bc62]" />
              About Us
            </span>

            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1a3d1a] leading-tight mt-2">
              A Hidden Gem in the Heart of{" "}
              <span className="text-[#f5b800]">Nature</span>
            </h2>

            <p className="mt-5 text-[#3a4226] leading-relaxed text-sm sm:text-base">
              Welcome to Crystal Farm House, where nature, comfort, and
              unforgettable experiences come together. Established with a vision of
              creating a peaceful countryside retreat, Crystal Farm House offers the
              perfect escape from the fast-paced demands of everyday life. Whether
              you are seeking relaxation, celebrating a special occasion, or hosting
              a memorable event, our farmhouse provides an exceptional setting
              surrounded by natural beauty and modern comforts.
            </p>

            <p className="mt-4 text-[#3a4226] leading-relaxed text-sm sm:text-base">
              Nestled amidst lush green landscapes, vibrant gardens, and fresh
              countryside air, Crystal Farm House is designed to help guests
              reconnect with nature while enjoying premium hospitality. Every corner
              of our property has been thoughtfully crafted to create a warm,
              welcoming atmosphere where families, friends, and corporate groups can
              create lasting memories.
            </p>

            <p className="mt-4 text-[#3a4226] leading-relaxed text-sm sm:text-base">
              From intimate family gatherings to grand celebrations, our dedicated
              team is committed to delivering outstanding service with attention to
              every detail. We believe every guest deserves a unique and
              personalized experience, and we strive to exceed expectations through
              exceptional care, comfort, and professionalism.
            </p>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {STATS.map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + 0.1 * i, duration: 0.6 }}
                    className="rounded-2xl border border-[#e0d6bc] bg-[#fdfaf2] p-3 text-center shadow-sm hover:shadow-md transition-shadow"
                  >
                    <Icon className="mx-auto h-4 w-4 text-[#f5b800]" />
                    <p className="mt-1.5 font-serif text-base font-bold text-[#2c5f2d]">
                      {s.value}
                    </p>
                    <p className="text-[11px] text-[#6b6650] mt-0.5">{s.label}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Image — property-aerial.jpg, SQUARE BOX, RIGHT side.
              Translates in from the right on scroll. */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-end items-center"
          >
            <div className="relative aspect-square w-full max-w-[400px] overflow-hidden rounded-none shadow-2xl ring-1 ring-[#e0d6bc]">
              { }
              <img
                src="/images/property-aerial.jpg"
                alt="Aerial view of Crystal Farm House property"
                className="h-full w-full object-cover transition-transform duration-[1.2s] hover:scale-105"
              />
              {/* Subtle gradient overlay for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a3d1a]/45 via-transparent to-transparent" />
            </div>

            {/* Floating "Est. 2018" badge — translates in from above */}
            <motion.div
              initial={{ opacity: 0, y: -40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.7, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-0 left-0 lg:left-auto lg:-left-3 rounded-none bg-[#2c5f2d] px-3 py-2 text-center shadow-2xl"
            >
              <p className="font-serif text-sm font-bold text-[#faf6ec] leading-none">Est. 2018</p>
              <p className="text-[8px] uppercase tracking-widest text-[#cfe2a3] mt-0.5">Family-run</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
