"use client";

import { motion } from "framer-motion";
import { Waves, BedDouble, Gamepad2, Baby, Flame, Lightbulb } from "lucide-react";

const AMENITIES = [
  {
    icon: Waves,
    title: "Private Pools",
    desc: "Designer big pool and separate kids pool with rain shower — lit for evening swims and built for all-day fun.",
  },
  {
    icon: BedDouble,
    title: "Wooden Bedrooms",
    desc: "Two cozy wooden-finish bedrooms with attached baths and a balcony overlooking the sunset.",
  },
  {
    icon: Gamepad2,
    title: "Indoor Games",
    desc: "Dabbo, Patti, and more — a dedicated indoor games corner for unforgettable nights with family and friends.",
  },
  {
    icon: Baby,
    title: "Kids Play Area",
    desc: "Swings, sea-saw, and a safe, secure zone where little ones can play freely all day long.",
  },
  {
    icon: Flame,
    title: "Open BBQ Kitchen",
    desc: "A furnished open kitchen with a dedicated BBQ area — cook, grill, and dine under the open sky.",
  },
  {
    icon: Lightbulb,
    title: "Night Lighting",
    desc: "Warm ambient lighting across the lawns, pool, and sitting areas — the estate glows beautifully after sundown.",
  },
];

export function Amenities() {
  return (
    <section
      id="amenities"
      className="relative bg-gradient-to-b from-[#fdfaf2] to-[#f5efe0] py-24 sm:py-28 overflow-hidden"
    >
      {/* Decorative blurred orbs */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#97bc62]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#f5b800]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] font-semibold mb-3 text-[#2c5f2d]">
            <span className="h-px w-8 bg-[#97bc62]" />
            Amenities
            <span className="h-px w-8 bg-[#97bc62]" />
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a3d1a] mt-3 leading-tight">
            We Offer Luxurious Amenities{" "}
            <span className="text-[#f5b800]">Just For You!</span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AMENITIES.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: (i % 3) * 0.08, duration: 0.6 }}
                className="group relative overflow-hidden rounded-none border border-[#e0d6bc] bg-white/80 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#f5b800]/60 hover:shadow-xl"
              >
                <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#97bc62]/10 transition-all duration-500 group-hover:scale-150 group-hover:bg-[#f5b800]/20" />
                <div className="relative">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-none bg-[#2c5f2d]/10 text-[#2c5f2d] transition-colors duration-300 group-hover:bg-[#f5b800] group-hover:text-[#1a3d1a]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-bold text-[#1a3d1a]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#6b6650] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
