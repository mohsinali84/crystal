"use client";

import { motion } from "framer-motion";
import {
  Waves,
  Trees,
  UtensilsCrossed,
  Flame,
  Gamepad2,
  BedDouble,
  Soup,
  Zap,
  Baby,
  ShieldCheck,
  Clock,
  Sun,
  Moon,
  CalendarDays,
} from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/919999999999?text=Hello%20Crystal%20Farm%2C%20I%27d%20like%20to%20book%20a%20slot";

const FACILITIES = [
  { icon: Waves, text: "Designer Big Pool + separate Kids pool with rain shower" },
  { icon: Soup, text: "3 washrooms + changing rooms + shower area" },
  { icon: Flame, text: "BBQ Area" },
  { icon: Trees, text: "Big Lush Green Lawn" },
  { icon: Gamepad2, text: "Indoor Games: Dabbo, Patti" },
  { icon: BedDouble, text: "2 Bedrooms with attached baths + Balcony with sunset view" },
  { icon: UtensilsCrossed, text: "Furnished Kitchen" },
  { icon: Zap, text: "Generator backup" },
  { icon: Baby, text: "Indoor dining + Sitting area + Swings & Sea-saw" },
  { icon: ShieldCheck, text: "Safe, secure & family-friendly environment" },
];

// Each rate is a separate square box. Grouped by slot for clear sectioning.
const RATE_GROUPS = [
  {
    slot: "10 Hour Slot",
    icon: Clock,
    tagline: "Check-in: 8 AM / 6 PM · Check-out: 8 PM / 6 AM",
    note: "Same rates for Public Holidays",
    rates: [
      { label: "Weekday Morning", price: "Rs. 40,000", highlight: false },
      { label: "Weekday Night", price: "Rs. 50,000", highlight: false },
      { label: "Weekend Morning", price: "Rs. 55,000", highlight: false },
      { label: "Weekend Night", price: "Rs. 65,000", highlight: false },
    ],
  },
  {
    slot: "22 Hour Slot",
    icon: CalendarDays,
    tagline: "Full day & night experience",
    note: "Security Deposit: Rs. 10,000 refundable on entry",
    rates: [
      { label: "Weekday", price: "Rs. 100,000", highlight: true },
      { label: "Weekend", price: "Rs. 120,000", highlight: true },
    ],
  },
];

export function Packages() {
  return (
    <section
      id="packages"
      className="relative bg-gradient-to-b from-[#f5efe0] to-[#efe6cf] py-24 sm:py-28 overflow-hidden"
    >
      {/* Decorative blurred orbs */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#97bc62]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#f5b800]/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header — bookings open banner */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-none bg-[#f5b800] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#1a3d1a] shadow-md"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-[#1a3d1a] animate-pulse" />
            Bookings Open
          </motion.div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a3d1a] leading-tight mt-5">
            Your Weekend Escape Starts Here at{" "}
            <span className="text-[#f5b800]">Crystal Farm 🌿</span>
          </h2>
          <p className="mt-4 text-[#3a4226] leading-relaxed text-sm sm:text-base">
            Plan your vacation and unwind at Karachi&apos;s favorite family &amp;
            friends farmhouse.
          </p>

          {/* Location strip */}
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-1 rounded-none border border-[#e0d6bc] bg-[#fdfaf2] px-5 py-3 text-sm shadow-sm">
            <span className="font-bold text-[#2c5f2d]">🔥 CRYSTAL FARM</span>
            <span className="text-[#6b6650]">— Gadap Town, Karachi</span>
            <span className="hidden sm:inline text-[#97bc62]">|</span>
            <span className="text-[#3a4226]">
              Just 10 mins drive from Gulshan-e-Maymar 🚘
            </span>
          </div>
        </div>

        {/* Facilities — square boxes with VARIETY of shapes.
            Each facility card is a square with a different shape:
            cut-corner, arch, hexagon, blob, leaf, circle. */}
        <div className="mt-16">
          <div className="mx-auto max-w-2xl text-center mb-10">
            <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] font-semibold mb-3 text-[#2c5f2d]">
              <span className="h-px w-8 bg-[#97bc62]" />
              Amenities
              <span className="h-px w-8 bg-[#97bc62]" />
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1a3d1a]">
              Facilities You&apos;ll <span className="text-[#f5b800]">Love</span>
            </h3>
          </div>

          {/* Small colorful square boxes grid — each card a different vibrant color */}
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-5">
            {FACILITIES.map((f, i) => {
              const Icon = f.icon;
              // Cycle through variety of shapes
              const shapes = [
                "shape-cutcorner",
                "shape-arch",
                "shape-hex",
                "shape-blob",
                "rounded-full",
                "shape-cutcorner",
                "shape-arch",
                "shape-hex",
                "shape-blob",
                "rounded-full",
              ];
              const shapeClass = shapes[i % shapes.length];
              // Cycle through variety of vibrant colors (bg + accent)
              const colors = [
                { bg: "bg-[#2c5f2d]", text: "text-[#faf6ec]", icon: "text-[#f5b800]", hover: "hover:bg-[#1a3d1a]" },
                { bg: "bg-[#f5b800]", text: "text-[#1a3d1a]", icon: "text-[#1a3d1a]", hover: "hover:bg-[#e0a800]" },
                { bg: "bg-[#97bc62]", text: "text-[#1a3d1a]", icon: "text-[#1a3d1a]", hover: "hover:bg-[#7fa84a]" },
                { bg: "bg-[#1a3d1a]", text: "text-[#faf6ec]", icon: "text-[#f5b800]", hover: "hover:bg-[#0f2410]" },
                { bg: "bg-[#d97706]", text: "text-[#faf6ec]", icon: "text-[#fff3b0]", hover: "hover:bg-[#b8650a]" },
                { bg: "bg-[#0f766e]", text: "text-[#faf6ec]", icon: "text-[#ffe066]", hover: "hover:bg-[#095c55]" },
                { bg: "bg-[#b45309]", text: "text-[#faf6ec]", icon: "text-[#ffe066]", hover: "hover:bg-[#8f4207]" },
                { bg: "bg-[#65a30d]", text: "text-[#faf6ec]", icon: "text-[#fff3b0]", hover: "hover:bg-[#4d7d0a]" },
                { bg: "bg-[#ca8a04]", text: "text-[#1a3d1a]", icon: "text-[#1a3d1a]", hover: "hover:bg-[#a6710a]" },
                { bg: "bg-[#166534]", text: "text-[#faf6ec]", icon: "text-[#f5b800]", hover: "hover:bg-[#0e4924]" },
              ];
              const color = colors[i % colors.length];
              return (
                <motion.div
                  key={f.text}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: (i % 5) * 0.06, duration: 0.5 }}
                  className={`group relative flex aspect-square flex-col items-center justify-center gap-1.5 overflow-hidden ${shapeClass} ${color.bg} ${color.hover} ${color.text} p-2.5 text-center shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1`}
                >
                  {/* Large faded number in background */}
                  <span className={`pointer-events-none absolute right-1 top-0 font-serif text-xl font-bold opacity-15`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* Number badge — top-left */}
                  <span className={`absolute left-1.5 top-1.5 flex h-5 w-5 items-center justify-center shape-cutcorner bg-white/25 font-serif text-[9px] font-bold backdrop-blur-sm`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* Icon — center */}
                  <span className={`relative z-10 inline-flex h-8 w-8 items-center justify-center shape-cutcorner bg-white/20 ${color.icon} backdrop-blur-sm transition-colors duration-300 group-hover:bg-white group-hover:text-[#1a3d1a]`}>
                    <Icon className="h-4 w-4" />
                  </span>

                  {/* Text — bottom */}
                  <p className={`relative z-10 text-[10px] leading-tight font-semibold`}>
                    {f.text}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <p className="mt-8 text-center font-serif text-lg italic text-[#2c5f2d]">
            And endless fun all day long 🤩
          </p>
        </div>

        {/* Rates — each rate is a separate SQUARE BOX.
            Grouped by slot (10 Hour / 22 Hour) with a header for each group. */}
        <div className="mt-20">
          <div className="mx-auto max-w-2xl text-center mb-10">
            <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] font-semibold mb-3 text-[#2c5f2d]">
              <span className="h-px w-8 bg-[#97bc62]" />
              Rates
              <span className="h-px w-8 bg-[#97bc62]" />
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1a3d1a]">
              Rates — <span className="text-[#f5b800]">Crystal Farm</span>
            </h3>
          </div>

          <div className="space-y-12">
            {RATE_GROUPS.map((group, gi) => {
              const GroupIcon = group.icon;
              return (
                <div key={group.slot}>
                  {/* Slot header */}
                  <div className="mb-6 flex flex-col items-center text-center sm:flex-row sm:justify-center sm:gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-none bg-[#2c5f2d] text-[#faf6ec] shadow-md">
                      <GroupIcon className="h-5 w-5" />
                    </span>
                    <div className="mt-2 sm:mt-0">
                      <h4 className="font-serif text-xl sm:text-2xl font-bold text-[#1a3d1a]">
                        {group.slot}
                      </h4>
                      <p className="text-xs text-[#6b6650]">{group.tagline}</p>
                    </div>
                  </div>

                  {/* Separate SQUARE cut-corner rate boxes */}
                  <div className="mx-auto grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
                    {group.rates.map((rate, ri) => (
                      <motion.div
                        key={rate.label}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ delay: ri * 0.08, duration: 0.5 }}
                        className={
                          rate.highlight
                            ? "group relative flex aspect-square flex-col items-center justify-center gap-2 overflow-hidden shape-cutcorner p-4 text-center shadow-xl ring-2 ring-[#f5b800] bg-[#1a3d1a] text-[#faf6ec] transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                            : "group relative flex aspect-square flex-col items-center justify-center gap-2 overflow-hidden shape-cutcorner border border-[#e0d6bc] bg-[#fdfaf2] p-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-[#f5b800]/60"
                        }
                      >
                        {/* Large faded price currency in background */}
                        <span
                          className={
                            rate.highlight
                              ? "pointer-events-none absolute right-1 top-0 font-serif text-3xl font-bold text-[#f5b800]/10"
                              : "pointer-events-none absolute right-1 top-0 font-serif text-3xl font-bold text-[#2c5f2d]/5"
                          }
                        >
                          Rs
                        </span>

                        {/* Number badge — top-left */}
                        <div
                          className={
                            rate.highlight
                              ? "absolute left-2 top-2 flex h-7 w-7 items-center justify-center shape-cutcorner bg-[#f5b800] font-serif text-[10px] font-bold text-[#1a3d1a]"
                              : "absolute left-2 top-2 flex h-7 w-7 items-center justify-center shape-cutcorner bg-[#1a3d1a] font-serif text-[10px] font-bold text-[#f5b800]"
                          }
                        >
                          {String(ri + 1).padStart(2, "0")}
                        </div>

                        {/* Label — top */}
                        <p
                          className={
                            rate.highlight
                              ? "relative z-10 mt-3 text-[10px] sm:text-xs font-semibold uppercase tracking-wide text-[#cfe2a3]"
                              : "relative z-10 mt-3 text-[10px] sm:text-xs font-semibold uppercase tracking-wide text-[#6b6650]"
                          }
                        >
                          {rate.label}
                        </p>

                        {/* Price — center, big */}
                        <p
                          className={
                            rate.highlight
                              ? "relative z-10 font-serif text-base sm:text-xl font-bold text-[#f5b800]"
                              : "relative z-10 font-serif text-base sm:text-xl font-bold text-[#2c5f2d]"
                          }
                        >
                          {rate.price}
                        </p>

                        {/* Book button — bottom */}
                        <a
                          href={WHATSAPP_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={
                            rate.highlight
                              ? "relative z-10 mt-1 inline-flex items-center justify-center shape-cutcorner bg-[#25D366] px-3 py-1.5 text-[10px] font-bold text-white shadow transition-colors hover:bg-[#1ebe5d]"
                              : "relative z-10 mt-1 inline-flex items-center justify-center shape-cutcorner bg-[#2c5f2d] px-3 py-1.5 text-[10px] font-bold text-[#faf6ec] shadow transition-colors hover:bg-[#1a3d1a]"
                          }
                        >
                          Book
                        </a>
                      </motion.div>
                    ))}
                  </div>

                  {/* Note under each group */}
                  <p className="mt-4 text-center text-xs text-[#6b6650]">{group.note}</p>
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-center text-xs text-[#6b6650]">
            * Security Deposit: Rs. 10,000 refundable on entry · Same rates apply
            for Public Holidays
          </p>
        </div>

        {/* Footer CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 flex flex-col items-center gap-4 rounded-none border border-[#e0d6bc] bg-[#1a3d1a] px-6 py-8 text-center shadow-xl"
        >
          <p className="font-serif text-xl sm:text-2xl font-bold text-[#faf6ec]">
            📍 Gadap Town, Karachi · Near Gulshan-e-Maymar
          </p>
          <p className="text-sm text-[#cfe2a3]">
            📞 DM or WhatsApp to lock your slot — limited dates available!
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-2 rounded-none bg-[#25D366] px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-[#25D366]/30 transition-all duration-300 hover:bg-[#1ebe5d] hover:-translate-y-0.5"
          >
            Lock Your Slot Now
          </a>
        </motion.div>
      </div>
    </section>
  );
}
