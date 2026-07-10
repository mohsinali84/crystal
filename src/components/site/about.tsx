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
      className="relative bg-[#faf6ec] py-24 sm:py-28 grain-bg"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
          {/* Image collage */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="overflow-hidden rounded-2xl shadow-xl">
                  { }
                  <img
                    src="/images/property-aerial.jpg"
                    alt="Aerial view of Crystal Farm House"
                    className="h-56 w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl shadow-xl">
                  { }
                  <img
                    src="/images/night-view.jpg"
                    alt="Crystal Farm House at night"
                    className="h-40 w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-10">
                <div className="overflow-hidden rounded-2xl shadow-xl">
                  { }
                  <img
                    src="/images/slide-bedroom.jpg"
                    alt="Bedroom interior"
                    className="h-40 w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl shadow-xl">
                  { }
                  <img
                    src="/images/extra-view.jpeg"
                    alt="Lush green grounds"
                    className="h-56 w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 rounded-2xl bg-[#2c5f2d] px-6 py-4 text-center shadow-2xl">
              <p className="font-serif text-2xl font-bold text-[#faf6ec]">Est. 2018</p>
              <p className="text-xs uppercase tracking-widest text-[#cfe2a3]">Family-run retreat</p>
            </div>
          </motion.div>

          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="leaf-divider text-xs uppercase tracking-[0.3em] font-semibold mb-4 inline-flex">
              About Us
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a3d1a] leading-tight mt-3">
              A sanctuary where time slows and nature welcomes you home
            </h2>
            <p className="mt-6 text-[#3a4226] leading-relaxed">
              Crystal Farm House began as a family dream — a quiet corner of the
              countryside where children could run barefoot on grass, where evenings
              would stretch into laughter by the pool, and where every sunrise would
              arrive wrapped in birdsong. What started as a private retreat for
              friends and family has grown into one of the region&apos;s most loved
              hideaways, hosting hundreds of celebrations, reunions, and restful
              escapes over the years.
            </p>
            <p className="mt-4 text-[#3a4226] leading-relaxed">
              Set across three acres of lush lawns, fruit trees, and fragrant
              flowerbeds, the property blends rustic farmhouse charm with the
              comforts of a modern villa. Every corner has been thoughtfully
              designed to help you disconnect from the noise of daily life and
              reconnect with the people who matter most.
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
                    transition={{ delay: 0.1 * i, duration: 0.6 }}
                    className="rounded-2xl border border-[#e0d6bc] bg-[#fdfaf2] p-4 text-center shadow-sm hover:shadow-md transition-shadow"
                  >
                    <Icon className="mx-auto h-5 w-5 text-[#97bc62]" />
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
