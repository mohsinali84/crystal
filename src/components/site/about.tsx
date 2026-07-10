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
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#b8860b]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center lg:gap-16">
          {/* Image — slide-aerial.jpg with translation animation (slides in from left) */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-3xl shadow-2xl ring-1 ring-[#e0d6bc]">
              { }
              <img
                src="/images/slide-aerial.jpg"
                alt="Aerial view of Crystal Farm House estate"
                className="h-[420px] w-full object-cover sm:h-[520px] transition-transform duration-[1.2s] hover:scale-105"
              />
              {/* Subtle gradient overlay for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a3d1a]/45 via-transparent to-transparent" />

              {/* Floating welcome badge — translates in from the right */}
              <motion.div
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="absolute bottom-6 left-6 right-6 sm:right-auto sm:max-w-xs rounded-2xl bg-[#faf6ec]/95 backdrop-blur-md px-6 py-4 shadow-xl ring-1 ring-[#e0d6bc]"
              >
                <div className="flex items-center gap-2">
                  <span className="inline-block h-2 w-2 rounded-full bg-[#b8860b]" />
                  <p className="text-xs uppercase tracking-[0.25em] font-semibold text-[#b8860b]">
                    Premium Farmhouse
                  </p>
                </div>
                <p className="mt-1.5 font-serif text-lg font-bold text-[#1a3d1a] leading-tight">
                  Private pool · Green lawns · Modern amenities
                </p>
              </motion.div>
            </div>

            {/* Floating "Est. 2018" badge — translates in from above */}
            <motion.div
              initial={{ opacity: 0, y: -40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.7, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -top-5 -right-3 sm:-right-5 rounded-2xl bg-[#2c5f2d] px-5 py-3 text-center shadow-2xl"
            >
              <p className="font-serif text-xl font-bold text-[#faf6ec]">Est. 2018</p>
              <p className="text-[10px] uppercase tracking-widest text-[#cfe2a3]">Family-run</p>
            </motion.div>
          </motion.div>

          {/* Text content — translates in from the right */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="leaf-divider text-xs uppercase tracking-[0.3em] font-semibold mb-4 inline-flex text-[#2c5f2d]">
              About Us
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a3d1a] leading-tight mt-3">
              Welcome to{" "}
              <span className="text-[#b8860b]">Crystal Farm</span>
            </h2>

            <p className="mt-4 font-serif text-xl sm:text-2xl font-semibold text-[#2c5f2d] leading-snug">
              Experience Luxury, Comfort &amp; Complete Privacy.
            </p>

            <p className="mt-6 text-[#3a4226] leading-relaxed text-base sm:text-lg">
              Escape the ordinary and experience the perfect blend of luxury,
              comfort, and privacy. Crystal Farm offers a premium farmhouse with a
              private swimming pool, modern amenities, spacious green lawns, and a
              peaceful atmosphere — ideal for family gatherings, birthdays,
              staycations, and special events. Create unforgettable memories in a
              place designed for relaxation and celebration.
            </p>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {STATS.map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + 0.1 * i, duration: 0.6 }}
                    className="rounded-2xl border border-[#e0d6bc] bg-[#fdfaf2] p-4 text-center shadow-sm hover:shadow-md transition-shadow"
                  >
                    <Icon className="mx-auto h-5 w-5 text-[#b8860b]" />
                    <p className="mt-2 font-serif text-xl font-bold text-[#2c5f2d]">
                      {s.value}
                    </p>
                    <p className="text-xs text-[#6b6650] mt-0.5">{s.label}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
