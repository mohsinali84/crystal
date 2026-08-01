"use client";

import { Leaf, MapPin, Phone, Mail, ArrowUp, Facebook, Instagram, Youtube, Music2 } from "lucide-react";

const NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Amenities", href: "#amenities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Packages", href: "#packages" },
  { label: "Contact", href: "#contact" },
];

const FACEBOOK_URL = "https://www.facebook.com/crystalfarmpk";
const INSTAGRAM_URL = "https://instagram.com/crystalfarmpk";
const TIKTOK_URL = "https://www.tiktok.com/@crystalfarmpk";
const YOUTUBE_URL = "https://www.youtube.com/watch?v=5Y4KUZhoZPY";

export function SiteFooter() {
  return (
    <footer className="bg-[#0f2410] text-[#cfe2a3]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="logo-shine relative h-12 w-12 overflow-hidden rounded-xl ring-2 ring-[#97bc62]/50 bg-[#faf6ec]">
                <img
                  src="/images/logo.png"
                  alt="Crystal Farm House logo"
                  className="h-full w-full object-cover"
                />
                <span className="logo-shine-sweep" aria-hidden="true" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-serif text-base font-bold text-[#faf6ec]">Crystal</span>
                <span className="font-serif text-base font-bold text-[#cfe2a3] -mt-0.5">
                  Farm House
                </span>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-[#cfe2a3]/80 max-w-sm">
              A private sanctuary of lush gardens, sparkling pools, and unforgettable
              moments — perfect for family getaways, celebrations, and serene retreats.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 text-xs text-[#97bc62]">
              <Leaf className="h-3.5 w-3.5" />
              Family-run since 2018
            </div>
          </div>

          {/* Quick links */}
          <div className="md:justify-self-center">
            <h4 className="font-serif text-sm font-bold uppercase tracking-widest text-[#faf6ec]">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-[#cfe2a3]/80 hover:text-[#97bc62] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-sm font-bold uppercase tracking-widest text-[#faf6ec]">
              Get in touch
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-[#97bc62] flex-none" />
                <a
                  href="https://www.google.com/maps/place/Karachi,+Pakistan/@24.86175,67.001607,18z/data=!4m15!1m8!3m7!1s0x3eb33e06651d4bbf:0x9cf92f44555a0c23!2sKarachi,+Pakistan!3b1!8m2!3d24.8607343!4d67.0011364!16zL20vMDRjam4!3m5!1s0x3eb33e06651d4bbf:0x9cf92f44555a0c23!8m2!3d24.8607343!4d67.0011364!16zL20vMDRjam4?hl=en-US&entry=ttu&g_ep=EgoyMDI2MDcyOS4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#cfe2a3]/80 hover:text-[#97bc62] transition-colors"
                >
                  Crystal Farm, Safari Block, Dua Greens Society, Gadap, Pakistan
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#97bc62] flex-none" />
                <a href="tel:+923361111669" className="text-[#cfe2a3]/80 hover:text-[#97bc62] transition-colors">
                  0336 1111669
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#97bc62] flex-none" />
                <a href="mailto:ctclfarm@gmail.com" className="text-[#cfe2a3]/80 hover:text-[#97bc62] transition-colors">
                  ctclfarm@gmail.com
                </a>
              </li>
            </ul>
            {/* Social links — colorful brand icons */}
            <div className="mt-5 flex items-center gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-[#feda75] via-[#d62976] to-[#962fbf] text-white shadow-md transition-transform duration-300 hover:scale-110"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1877f2] text-white shadow-md transition-transform duration-300 hover:scale-110"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#ff0000] text-white shadow-md transition-transform duration-300 hover:scale-110"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black text-white shadow-md ring-1 ring-white/30 transition-transform duration-300 hover:scale-110"
              >
                <Music2 className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="text-xs text-[#cfe2a3]/60 text-center sm:text-left">
            © {new Date().getFullYear()} Crystal Farm House. All rights reserved.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs text-[#cfe2a3]/80 hover:bg-white/10 hover:text-[#faf6ec] transition"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
