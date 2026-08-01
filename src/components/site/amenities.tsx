"use client";

import { motion } from "framer-motion";
import {
  Waves,
  Trees,
  UtensilsCrossed,
  Wifi,
  Car,
  AirVent,
  Gamepad2,
  Flame,
  Music,
  Dumbbell,
  Camera,
  Shirt,
} from "lucide-react";

const AMENITIES = [
  {
    icon: Waves,
    title: "Private Swimming Pool",
    desc: "Heated, lit for night swims, with a separate shallow zone for kids.",
  },
  {
    icon: Trees,
    title: "Lush Garden Lawns",
    desc: "Three acres of manicured green — perfect for picnics, yoga, or barefoot walks.",
  },
  {
    icon: UtensilsCrossed,
    title: "Fully Equipped Kitchen",
    desc: "Modern appliances, cookware, and a dining area that seats 12 comfortably.",
  },
  {
    icon: AirVent,
    title: "Air-Conditioned Rooms",
    desc: "Every bedroom stays cool and quiet with premium climate control.",
  },
  {
    icon: Wifi,
    title: "High-Speed Wi-Fi",
    desc: "Stay connected if you must — fiber throughout the entire property.",
  },
  {
    icon: Car,
    title: "Ample Parking",
    desc: "Private, secure driveway with space for up to 8 vehicles.",
  },
  {
    icon: Gamepad2,
    title: "Indoor Games Lounge",
    desc: "Foosball, carrom, board games, and a cosy lounge for late-night fun.",
  },
  {
    icon: Flame,
    title: "Bonfire Pit",
    desc: "Evening bonfires under the stars — marshmallows and stories included.",
  },
  {
    icon: Music,
    title: "Sound System",
    desc: "Indoor and outdoor Bluetooth speakers for your perfect playlist.",
  },
  {
    icon: Dumbbell,
    title: "Open-Air Gym Corner",
    desc: "A small fitness nook overlooking the garden for morning routines.",
  },
  {
    icon: Camera,
    title: "Scenic Photo Spots",
    desc: "Curated corners — pergolas, swings, and tree lines made for memories.",
  },
  {
    icon: Shirt,
    title: "Housekeeping & Linen",
    desc: "Fresh linens, daily cleanup, and an attentive caretaker on site.",
  },
];

export function Amenities() {
  return (
    <section
      id="amenities"
      className="relative bg-gradient-to-b from-[#fdfaf2] to-[#f5efe0] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="leaf-divider text-xs uppercase tracking-[0.3em] font-semibold mb-4 inline-flex text-[#2c5f2d]">
            Amenities
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a3d1a] mt-3">
            Everything you need, nothing you don&apos;t
          </h2>
          <p className="mt-5 text-[#3a4226] leading-relaxed">
            Thoughtful comforts woven through every corner of the estate — so you
            can settle in, switch off, and simply be. From the moment you arrive,
            you&apos;ll find the small things taken care of and the big things
            waiting for you to enjoy.
          </p>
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
                className="group relative overflow-hidden rounded-2xl border border-[#e0d6bc] bg-white/80 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#97bc62]/60 hover:shadow-xl"
              >
                <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#97bc62]/10 transition-all duration-500 group-hover:scale-150 group-hover:bg-[#97bc62]/20" />
                <div className="relative">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#2c5f2d]/10 text-[#2c5f2d] transition-colors duration-300 group-hover:bg-[#2c5f2d] group-hover:text-[#faf6ec]">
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
