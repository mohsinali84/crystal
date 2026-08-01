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

        {/* Facilities — vertical timeline design.
            Each facility is a vertical row: number + icon (centered) on top,
            text below, connected by a vertical line. */}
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

          {/* Vertical timeline list */}
          <div className="relative mx-auto max-w-3xl">
            {/* Vertical connecting line */}
            <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-[#97bc62]/40 via-[#f5b800]/40 to-[#97bc62]/40" />

            <div className="space-y-5">
              {FACILITIES.map((f, i) => {
                const Icon = f.icon;
                const isLeft = i % 2 === 0;
                return (
                  <motion.div
                    key={f.text}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ delay: i * 0.06, duration: 0.5 }}
                    className={`relative flex items-center gap-4 ${
                      isLeft ? "sm:flex-row" : "sm:flex-row-reverse"
                    }`}
                  >
                    {/* Number node on the timeline */}
                    <div className="relative z-10 flex-none">
                      <div className="flex h-12 w-12 items-center justify-center rounded-none bg-[#1a3d1a] text-[#f5b800] font-serif text-sm font-bold shadow-md ring-4 ring-[#faf6ec]">
                        {String(i + 1).padStart(2, "0")}
                      </div>
                    </div>

                    {/* Content card */}
                    <div
                      className={`flex-1 group rounded-none border border-[#e0d6bc] bg-[#fdfaf2] p-4 shadow-sm transition-all duration-300 hover:shadow-md hover:border-[#f5b800]/60 ${
                        isLeft ? "sm:text-right" : "sm:text-left"
                      }`}
                    >
                      <div
                        className={`flex items-center gap-3 ${
                          isLeft ? "sm:flex-row-reverse" : "flex-row"
                        }`}
                      >
                        <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-none bg-[#2c5f2d]/10 text-[#2c5f2d] transition-colors group-hover:bg-[#f5b800] group-hover:text-[#1a3d1a]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <p className="text-sm text-[#3a4226] leading-snug font-medium">
                          {f.text}
                        </p>
                      </div>
                    </div>

                    {/* Spacer for the other half on desktop */}
                    <div className="hidden sm:block sm:flex-1" />
                  </motion.div>
                );
              })}
            </div>
          </div>

          <p className="mt-10 text-center font-serif text-lg italic text-[#2c5f2d]">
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

                  {/* Long horizontal rate boxes — full width rectangles */}
                  <div className="mx-auto max-w-4xl space-y-3">
                    {group.rates.map((rate, ri) => (
                      <motion.div
                        key={rate.label}
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ delay: ri * 0.08, duration: 0.5 }}
                        className={
                          rate.highlight
                            ? "group relative flex items-center justify-between gap-4 overflow-hidden shape-cutcorner px-5 py-4 shadow-xl ring-2 ring-[#f5b800] bg-[#1a3d1a] text-[#faf6ec] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl"
                            : "group relative flex items-center justify-between gap-4 overflow-hidden shape-cutcorner border border-[#e0d6bc] bg-[#fdfaf2] px-5 py-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:border-[#f5b800]/60"
                        }
                      >
                        {/* Large faded price currency in background */}
                        <span
                          className={
                            rate.highlight
                              ? "pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-serif text-5xl font-bold text-[#f5b800]/10"
                              : "pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-serif text-5xl font-bold text-[#2c5f2d]/5"
                          }
                        >
                          Rs
                        </span>

                        {/* Left: number + label */}
                        <div className="relative z-10 flex items-center gap-3">
                          <span
                            className={
                              rate.highlight
                                ? "flex h-9 w-9 flex-none items-center justify-center rounded-none bg-[#f5b800] font-serif text-sm font-bold text-[#1a3d1a]"
                                : "flex h-9 w-9 flex-none items-center justify-center rounded-none bg-[#1a3d1a] font-serif text-sm font-bold text-[#f5b800]"
                            }
                          >
                            {String(ri + 1).padStart(2, "0")}
                          </span>
                          <p
                            className={
                              rate.highlight
                                ? "text-sm sm:text-base font-semibold uppercase tracking-wide text-[#cfe2a3]"
                                : "text-sm sm:text-base font-semibold uppercase tracking-wide text-[#3a4226]"
                            }
                          >
                            {rate.label}
                          </p>
                        </div>

                        {/* Right: price + book button */}
                        <div className="relative z-10 flex items-center gap-3">
                          <p
                            className={
                              rate.highlight
                                ? "font-serif text-lg sm:text-2xl font-bold text-[#f5b800]"
                                : "font-serif text-lg sm:text-2xl font-bold text-[#2c5f2d]"
                            }
                          >
                            {rate.price}
                          </p>
                          <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={
                              rate.highlight
                                ? "inline-flex items-center justify-center shape-cutcorner bg-[#25D366] px-4 py-2 text-xs font-bold text-white shadow transition-colors hover:bg-[#1ebe5d]"
                                : "inline-flex items-center justify-center shape-cutcorner bg-[#2c5f2d] px-4 py-2 text-xs font-bold text-[#faf6ec] shadow transition-colors hover:bg-[#1a3d1a]"
                            }
                          >
                            Book
                          </a>
                        </div>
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
