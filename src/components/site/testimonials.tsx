"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

type Testimonial = {
  text: string;
  name: string;
  role: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    name: "John Doe",
    role: "CEO",
  },
  {
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    name: "John Doe",
    role: "CEO",
  },
  {
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    name: "John Doe",
    role: "CEO",
  },
  {
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    name: "John Doe",
    role: "CEO",
  },
  {
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    name: "John Doe",
    role: "CEO",
  },
  {
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    name: "John Doe",
    role: "CEO",
  },
  {
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    name: "John Doe",
    role: "CEO",
  },
];

// Avatar initials background colors — cycle through for variety
const AVATAR_COLORS = [
  "bg-[#2c5f2d] text-[#f5b800]",
  "bg-[#f5b800] text-[#1a3d1a]",
  "bg-[#97bc62] text-[#1a3d1a]",
  "bg-[#1a3d1a] text-[#f5b800]",
  "bg-[#d97706] text-[#faf6ec]",
  "bg-[#0f766e] text-[#ffe066]",
  "bg-[#b45309] text-[#ffe066]",
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative bg-[#faf6ec] py-24 sm:py-28 grain-bg overflow-hidden"
    >
      {/* Decorative blurred orbs */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#97bc62]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#f5b800]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] font-semibold mb-3 text-[#2c5f2d]">
            <span className="h-px w-8 bg-[#97bc62]" />
            Testimonials
            <span className="h-px w-8 bg-[#97bc62]" />
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a3d1a] leading-tight mt-3">
            From People Who Have{" "}
            <span className="text-[#f5b800]">Experienced It</span>
          </h2>
          <p className="mt-4 font-serif text-xl sm:text-2xl font-semibold text-[#2c5f2d]">
            What Customers Says?
          </p>
          <p className="mt-4 text-[#3a4226] leading-relaxed text-sm sm:text-base">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
            tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
          </p>
        </div>

        {/* Testimonials grid — 7 cards, responsive grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => {
            const avatarColor = AVATAR_COLORS[i % AVATAR_COLORS.length];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: (i % 3) * 0.08, duration: 0.5 }}
                className="group relative flex flex-col rounded-none border border-[#e0d6bc] bg-[#fdfaf2] p-6 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-[#f5b800]/60 hover:-translate-y-1"
              >
                {/* Quote icon — top */}
                <div className="mb-3 flex items-center justify-between">
                  <Quote className="h-8 w-8 text-[#97bc62]/40" />
                  {/* Star rating */}
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, si) => (
                      <Star
                        key={si}
                        className="h-3.5 w-3.5 fill-[#f5b800] text-[#f5b800]"
                      />
                    ))}
                  </div>
                </div>

                {/* Testimonial text */}
                <p className="text-sm text-[#3a4226] leading-relaxed flex-1">
                  &ldquo;{t.text}&rdquo;
                </p>

                {/* Divider */}
                <div className="my-4 h-px bg-[#e0d6bc]" />

                {/* Author — avatar + name + role */}
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-11 w-11 flex-none items-center justify-center rounded-full font-serif text-sm font-bold ${avatarColor}`}
                  >
                    {t.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                  <div>
                    <p className="font-serif text-sm font-bold text-[#1a3d1a]">
                      {t.name}
                    </p>
                    <p className="text-xs text-[#6b6650]">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
