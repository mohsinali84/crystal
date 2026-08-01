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
  {
    icon: Waves,
    title: "Designer Big Pool + Kids Pool",
    desc: "Enjoy a refreshing day by our big designer swimming pool, perfect for families and friends. We also have a separate kids' pool where children can safely have fun. The rain shower adds to the experience and keeps everyone refreshed. It's a great place to relax, swim, and enjoy time together.",
  },
  {
    icon: ShowerHead,
    title: "Washrooms, Changing Rooms & Shower Area",
    desc: "The farmhouse has 3 clean washrooms along with changing rooms and a separate shower area. Everything is kept neat and convenient for guests, especially after enjoying the pool. You can easily change, freshen up, and get ready without any hassle.",
  },
  {
    icon: Flame,
    title: "BBQ Area",
    desc: "Our BBQ area is a great spot to enjoy a meal with your family and friends. Bring your favorite BBQ items, fire up the grill, and enjoy a relaxed outdoor meal. It's especially nice for evening gatherings and family get-togethers.",
  },
  {
    icon: Trees,
    title: "Big Lush Green Lawn",
    desc: "The large green lawn gives you plenty of space to sit, relax, and enjoy the outdoors. Kids can play around while families spend time together. You can also use the lawn for small gatherings, games, photos, or simply enjoy the fresh open space.",
  },
  {
    icon: Gamepad2,
    title: "Indoor Games: Dabbo & Patti",
    desc: "When you want to take a break from swimming and outdoor activities, you can enjoy some indoor games. Dabbo and Patti are available for some simple, fun competition with family and friends. It's a nice way to spend time together, especially in the evening.",
  },
  {
    icon: BedDouble,
    title: "2 Bedrooms with Attached Baths & Sunset Balcony",
    desc: "There are 2 comfortable bedrooms, both with attached bathrooms for added privacy and convenience. After a busy day, you can relax and get some proper rest. The balcony is a special spot to sit back and enjoy the beautiful sunset views.",
  },
  {
    icon: UtensilsCrossed,
    title: "Furnished Kitchen",
    desc: "The farmhouse has a furnished kitchen where you can prepare your own meals during your stay. It's convenient for families who prefer homemade food. You can easily prepare breakfast, lunch, dinner, or snacks whenever you like.",
  },
  {
    icon: Zap,
    title: "Generator Backup",
    desc: "We have generator backup so you can continue enjoying your stay even if there is a power interruption. It helps keep the important facilities running and makes your time at the farmhouse more comfortable and convenient.",
  },
  {
    icon: Baby,
    title: "Indoor Dining, Sitting Area, Swings & Sea-Saw",
    desc: "There is a comfortable indoor sitting and dining area where everyone can sit together, have meals, and relax. For the kids, we also have swings and a sea-saw to keep them entertained. It's a simple setup where the whole family can spend quality time together.",
  },
  {
    icon: ShieldCheck,
    title: "Safe, Secure & Family-Friendly Environment",
    desc: "The farmhouse is designed with families in mind, offering a peaceful and comfortable environment. You can enjoy your time here with your family without worrying about the usual city noise and busy surroundings. Our aim is to provide a safe, clean, and relaxing place for everyone.",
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

        {/* Facilities list — detailed cards with number, icon, title, and description */}
        <div className="mt-14 space-y-5">
          {FACILITIES.map((f, i) => {
            const Icon = f.icon;
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: (i % 2) * 0.08, duration: 0.6 }}
                className={`group relative flex flex-col gap-4 overflow-hidden rounded-none border border-[#e0d6bc] bg-[#fdfaf2] p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:border-[#f5b800]/60 sm:flex-row sm:items-start ${
                  isLeft ? "sm:flex-row" : "sm:flex-row-reverse"
                }`}
              >
                {/* Number + Icon — left or right based on alternation */}
                <div className={`flex flex-none flex-col items-center gap-3 sm:w-32 ${isLeft ? "sm:order-1" : "sm:order-2"}`}>
                  <div className="flex h-14 w-14 items-center justify-center rounded-none bg-[#1a3d1a] font-serif text-lg font-bold text-[#f5b800] shadow-md transition-colors duration-300 group-hover:bg-[#f5b800] group-hover:text-[#1a3d1a]">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-none bg-[#2c5f2d]/10 text-[#2c5f2d] transition-colors duration-300 group-hover:bg-[#2c5f2d] group-hover:text-[#faf6ec]">
                    <Icon className="h-6 w-6" />
                  </span>
                </div>

                {/* Content — title + description */}
                <div className={`flex-1 ${isLeft ? "sm:order-2 sm:text-left" : "sm:order-1 sm:text-right"}`}>
                  <div className={`flex items-center gap-2 ${isLeft ? "" : "sm:justify-end"}`}>
                    <span className="font-serif text-xs font-bold text-[#f5b800]">—</span>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1a3d1a] leading-tight">
                      {f.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm sm:text-base text-[#3a4226] leading-relaxed">
                    {f.desc}
                  </p>
                </div>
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
