"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, MessageCircle, Instagram, Facebook, Youtube, Music2 } from "lucide-react";

// WhatsApp number: 0336 1111669 → international format 923361111669
const WHATSAPP_NUMBER = "923361111669";
const WHATSAPP_URL =
  `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Crystal%20Farm%2C%20I%27d%20like%20to%20enquire%20about%20availability`;

// Google Maps link for Karachi, Pakistan (Crystal Farm location)
const MAPS_URL =
  "https://www.google.com/maps/place/Karachi,+Pakistan/@24.86175,67.001607,18z/data=!4m15!1m8!3m7!1s0x3eb33e06651d4bbf:0x9cf92f44555a0c23!2sKarachi,+Pakistan!3b1!8m2!3d24.8607343!4d67.0011364!16zL20vMDRjam4!3m5!1s0x3eb33e06651d4bbf:0x9cf92f44555a0c23!8m2!3d24.8607343!4d67.0011364!16zL20vMDRjam4?hl=en-US&entry=ttu&g_ep=EgoyMDI2MDcyOS4wIKXMDSoASAFQAw%3D%3D";

// Social links
const FACEBOOK_URL = "https://www.facebook.com/crystalfarmpk";
const INSTAGRAM_URL = "https://instagram.com/crystalfarmpk";
const TIKTOK_URL = "https://www.tiktok.com/@crystalfarmpk";
const YOUTUBE_URL = "https://www.youtube.com/watch?v=5Y4KUZhoZPY";

const CONTACT_INFO = [
  {
    icon: MapPin,
    label: "Location",
    value: "Crystal Farm, Safari Block, Dua Greens Society, Gadap, Pakistan",
    href: MAPS_URL,
  },
  {
    icon: Phone,
    label: "Call / WhatsApp",
    value: "0336 1111669",
    href: `tel:+${WHATSAPP_NUMBER}`,
  },
  {
    icon: Mail,
    label: "Email",
    value: "ctclfarm@gmail.com",
    href: "mailto:ctclfarm@gmail.com",
  },
  {
    icon: Clock,
    label: "Check-in / Check-out",
    value: "Check-in 3:00 PM · Check-out 11:00 AM",
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="relative bg-[#1a3d1a] py-24 sm:py-28 overflow-hidden"
    >
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-[#97bc62] blur-3xl" />
        <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-[#97bc62] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: heading + contact info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] font-semibold text-[#cfe2a3] mb-4">
              <span className="h-px w-8 bg-[#97bc62]" />
              Contact
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#faf6ec] leading-tight">
              Let&apos;s plan your perfect retreat
            </h2>
            <p className="mt-5 text-[#cfe2a3]/90 leading-relaxed max-w-lg">
              Reach out for availability, custom packages, or just to say hello.
              We typically reply within a few hours — our caretaker is also on
              WhatsApp round the clock.
            </p>

            <div className="mt-10 space-y-5">
              {CONTACT_INFO.map((item, i) => {
                const Icon = item.icon;
                const content = (
                  <div className="flex items-start gap-4">
                    <div className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-[#97bc62]/15 text-[#97bc62] ring-1 ring-[#97bc62]/30">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest text-[#97bc62] font-semibold">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-[#faf6ec]">{item.value}</p>
                    </div>
                  </div>
                );
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + i * 0.08, duration: 0.6 }}
                  >
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="block hover:opacity-80 transition-opacity"
                      >
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#25D366]/30 transition-all duration-300 hover:bg-[#1ebe5d] hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#f5b800] px-6 py-3 text-sm font-semibold text-[#1a3d1a] shadow-lg shadow-[#f5b800]/30 transition-all duration-300 hover:bg-[#e0a800] hover:-translate-y-0.5"
              >
                <MapPin className="h-4 w-4" />
                View on Google Maps
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-tr from-[#feda75] via-[#d62976] to-[#962fbf] text-white shadow-lg transition-transform duration-300 hover:scale-110"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#1877f2] text-white shadow-lg transition-transform duration-300 hover:scale-110"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#ff0000] text-white shadow-lg transition-transform duration-300 hover:scale-110"
              >
                <Youtube className="h-5 w-5" />
              </a>
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-black text-white shadow-lg ring-1 ring-white/30 transition-transform duration-300 hover:scale-110"
              >
                <Music2 className="h-5 w-5" />
              </a>
            </div>

            {/* Embedded Google Map */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="mt-8 overflow-hidden rounded-2xl border-2 border-white/15 shadow-xl"
            >
              <iframe
                title="Crystal Farm House location on Google Maps"
                src="https://www.google.com/maps?q=Karachi,Pakistan&hl=en&z=12&output=embed"
                width="100%"
                height="260"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </motion.div>
          </motion.div>

          {/* Right: enquiry form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="rounded-3xl bg-[#faf6ec] p-7 sm:p-9 shadow-2xl"
          >
            <h3 className="font-serif text-2xl font-bold text-[#1a3d1a]">
              Send an enquiry
            </h3>
            <p className="mt-1 text-sm text-[#6b6650]">
              Fill this in and we&apos;ll get back to you on WhatsApp with availability.
            </p>

            <form
              className="mt-6 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                const name = fd.get("name");
                const phone = fd.get("phone");
                const date = fd.get("date");
                const guests = fd.get("guests");
                const message = fd.get("message");
                const text = `Hello Crystal Farm House!%0A%0AName: ${name}%0APhone: ${phone}%0APreferred date: ${date}%0AGuests: ${guests}%0AMessage: ${message}`;
                window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Full name" name="name" placeholder="Your name" required />
                <Field label="Phone" name="phone" type="tel" placeholder="+91 ..." required />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Preferred date" name="date" type="date" required />
                <Field label="Guests" name="guests" type="number" placeholder="e.g. 12" required />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#2c5f2d] mb-1.5">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell us about your plans — celebration, weekend getaway, etc."
                  className="w-full rounded-xl border border-[#e0d6bc] bg-white px-4 py-3 text-sm text-[#2a331f] placeholder:text-[#a89e80] focus:outline-none focus:ring-2 focus:ring-[#2c5f2d] focus:border-transparent transition resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#2c5f2d] px-6 py-3.5 text-sm font-semibold text-[#faf6ec] shadow-lg transition-all duration-300 hover:bg-[#1a3d1a] hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" />
                Send via WhatsApp
              </button>
              <p className="text-center text-xs text-[#6b6650]">
                This opens WhatsApp with your details pre-filled. No data is stored.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-wider text-[#2c5f2d] mb-1.5">
        {label} {required && <span className="text-[#97bc62]">*</span>}
      </label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border border-[#e0d6bc] bg-white px-4 py-3 text-sm text-[#2a331f] placeholder:text-[#a89e80] focus:outline-none focus:ring-2 focus:ring-[#2c5f2d] focus:border-transparent transition"
      />
    </div>
  );
}
