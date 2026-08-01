"use client";

import { motion } from "framer-motion";
import { Check, Star, MessageCircle, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

type Pkg = {
  name: string;
  tagline: string;
  price: string;
  unit: string;
  features: string[];
  highlight?: boolean;
};

const PACKAGES: Pkg[] = [
  {
    name: "Day Retreat",
    tagline: "Perfect for a sunlit day escape",
    price: "₹14,999",
    unit: "per day · up to 15 guests",
    features: [
      "8 AM – 6 PM access",
      "Full property use",
      "Pool & garden access",
      "Kitchen & dining",
      "Free parking",
      "Caretaker on site",
    ],
  },
  {
    name: "Weekend Getaway",
    tagline: "Our most loved package",
    price: "₹29,999",
    unit: "2 nights · up to 12 guests",
    highlight: true,
    features: [
      "Fri 3 PM – Sun 11 AM",
      "3 AC bedrooms",
      "Heated night pool",
      "Bonfire pit evening",
      "Indoor games lounge",
      "Continental breakfast",
      "Sound system",
      "Daily housekeeping",
    ],
  },
  {
    name: "Celebration Package",
    tagline: "Birthdays, anniversaries & reunions",
    price: "₹49,999",
    unit: "2 nights · up to 30 guests",
    features: [
      "Full property buyout",
      "Event setup assistance",
      "Decor & lighting basics",
      "DJ console + speakers",
      "Catering on request",
      "Late-night pool access",
      "Bonfire + BBQ setup",
      "Dedicated event host",
    ],
  },
];

const WHATSAPP_URL =
  "https://wa.me/919999999999?text=Hello%20Crystal%20Farm%20House%2C%20I%27d%20like%20to%20enquire%20about%20availability";

export function Packages() {
  return (
    <section
      id="packages"
      className="relative bg-gradient-to-b from-[#f5efe0] to-[#efe6cf] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="leaf-divider text-xs uppercase tracking-[0.3em] font-semibold mb-4 inline-flex text-[#2c5f2d]">
            Packages
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a3d1a] mt-3">
            Choose your kind of escape
          </h2>
          <p className="mt-5 text-[#3a4226] leading-relaxed">
            Transparent pricing, no hidden surprises. Every package includes full
            property access, on-site caretaker, and the warm hospitality Crystal
            Farm House is known for. Custom packages available on request.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8 items-stretch">
          {PACKAGES.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.12, duration: 0.7 }}
              className={cn(
                "relative flex flex-col rounded-3xl p-7 sm:p-8 transition-all duration-300 hover:-translate-y-2",
                pkg.highlight
                  ? "bg-[#1a3d1a] text-[#faf6ec] shadow-2xl ring-2 ring-[#97bc62] lg:scale-105"
                  : "bg-[#fdfaf2] text-[#2a331f] shadow-lg ring-1 ring-[#e0d6bc] hover:shadow-xl"
              )}
            >
              {pkg.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-[#97bc62] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1a3d1a] shadow-lg">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  Most Popular
                </div>
              )}

              <div className="mb-1 flex items-center gap-2">
                {!pkg.highlight && <Sparkles className="h-4 w-4 text-[#97bc62]" />}
                <h3
                  className={cn(
                    "font-serif text-2xl font-bold",
                    pkg.highlight ? "text-[#faf6ec]" : "text-[#1a3d1a]"
                  )}
                >
                  {pkg.name}
                </h3>
              </div>
              <p
                className={cn(
                  "text-sm",
                  pkg.highlight ? "text-[#cfe2a3]" : "text-[#6b6650]"
                )}
              >
                {pkg.tagline}
              </p>

              <div className="mt-6 flex items-baseline gap-1.5">
                <span
                  className={cn(
                    "font-serif text-4xl font-extrabold",
                    pkg.highlight ? "text-white" : "text-[#2c5f2d]"
                  )}
                >
                  {pkg.price}
                </span>
              </div>
              <p
                className={cn(
                  "mt-1 text-xs",
                  pkg.highlight ? "text-[#cfe2a3]" : "text-[#6b6650]"
                )}
              >
                {pkg.unit}
              </p>

              <ul className="mt-7 space-y-3 flex-1">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <span
                      className={cn(
                        "mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full",
                        pkg.highlight
                          ? "bg-[#97bc62] text-[#1a3d1a]"
                          : "bg-[#97bc62]/20 text-[#2c5f2d]"
                      )}
                    >
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    <span
                      className={cn(
                        pkg.highlight ? "text-[#e8efcf]" : "text-[#3a4226]"
                      )}
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5",
                  pkg.highlight
                    ? "bg-[#97bc62] text-[#1a3d1a] hover:bg-[#a8cc73]"
                    : "bg-[#2c5f2d] text-[#faf6ec] hover:bg-[#1a3d1a]"
                )}
              >
                <MessageCircle className="h-4 w-4" />
                Book via WhatsApp
              </a>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-[#6b6650]">
          * Prices are indicative and may vary by season, day of week, and group size.
          A 50% advance confirms your booking. Cancellations free up to 7 days before.
        </p>
      </div>
    </section>
  );
}
