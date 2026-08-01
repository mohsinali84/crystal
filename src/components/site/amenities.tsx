"use client";

import { motion } from "framer-motion";
import {
  Waves,
  ShowerHead,
  Flame,
  Trees,
  Gamepad2,
  BedDouble,
  UtensilsCrossed,
  Zap,
  Baby,
  ShieldCheck,
} from "lucide-react";

const FACILITIES = [
  { icon: Waves, text: "Designer Big Pool + separate Kids pool with rain shower" },
  { icon: ShowerHead, text: "3 washrooms + changing rooms + shower area" },
  { icon: Flame, text: "BBQ Area" },
  { icon: Trees, text: "Big Lush Green Lawn" },
  { icon: Gamepad2, text: "Indoor Games: Dabbo, Patti" },
  { icon: BedDouble, text: "2 Bedrooms with attached baths + Balcony with sunset view" },
  { icon: UtensilsCrossed, text: "Furnished Kitchen" },
  { icon: Zap, text: "Generator backup" },
  { icon: Baby, text: "Indoor dining + Sitting area + Swings & Sea-saw" },
  { icon: ShieldCheck, text: "Safe, secure & family-friendly environment" },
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

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] font-semibold mb-3 text-[#2c5f2d]">
            <span className="h-px w-8 bg-[#97bc62]" />
            Amenities
            <span className="h-px w-8 bg-[#97bc62]" />
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a3d1a] mt-3 leading-tight">
            Facilities You&apos;ll <span className="text-[#f5b800]">Love</span>
          </h2>
        </div>

        {/* Numbered facilities grid — 2 columns on desktop, sharp-cornered cards
            with a big number badge, icon, and text. */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {FACILITIES.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.text}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: (i % 2) * 0.08, duration: 0.5 }}
                className="group relative flex items-center gap-4 overflow-hidden rounded-none border border-[#e0d6bc] bg-[#fdfaf2] p-5 shadow-sm transition-all duration-300 hover:shadow-md hover:border-[#f5b800]/60"
              >
                {/* Large faded number in the background */}
                <span className="pointer-events-none absolute right-2 top-0 font-serif text-4xl font-bold text-[#2c5f2d]/5 transition-colors duration-300 group-hover:text-[#f5b800]/15">
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Number badge */}
                <div className="relative z-10 flex h-12 w-12 flex-none items-center justify-center rounded-none bg-[#1a3d1a] font-serif text-base font-bold text-[#f5b800] shadow-md transition-colors duration-300 group-hover:bg-[#f5b800] group-hover:text-[#1a3d1a]">
                  {String(i + 1).padStart(2, "0")}
                </div>

                {/* Icon */}
                <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-none bg-[#2c5f2d]/10 text-[#2c5f2d] transition-colors duration-300 group-hover:bg-[#2c5f2d] group-hover:text-[#faf6ec]">
                  <Icon className="h-5 w-5" />
                </span>

                {/* Text — right padding to avoid overlapping the background number */}
                <p className="relative z-10 pr-10 text-sm sm:text-base text-[#3a4226] leading-snug font-medium">
                  {f.text}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Closing line */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-10 text-center font-serif text-xl sm:text-2xl italic text-[#2c5f2d]"
        >
          And endless fun all day long 🤩
        </motion.p>
      </div>
    </section>
  );
}
