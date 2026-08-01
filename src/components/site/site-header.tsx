"use client";

import { useEffect, useState } from "react";
import { Menu, X, Leaf } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Amenities", href: "#amenities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Packages", href: "#packages" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_ITEMS.map((n) => n.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-[#faf6ec]/95 backdrop-blur-md shadow-[0_4px_30px_-12px_rgba(44,95,45,0.25)] border-b border-[#e0d6bc]/60"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo — left corner */}
          <a
            href="#home"
            className="group flex items-center gap-3"
            aria-label="Crystal Farm House — Home"
          >
            <div className="logo-shine relative h-12 w-12 sm:h-14 sm:w-14 overflow-hidden rounded-xl ring-2 ring-[#97bc62]/50 bg-[#fdfaf2] shadow-md transition-transform duration-500 group-hover:scale-105">
              <img
                src="/images/logo.png"
                alt="Crystal Farm House logo"
                className="h-full w-full object-cover"
              />
              <span className="logo-shine-sweep" aria-hidden="true" />
            </div>
            <div className="hidden sm:flex flex-col leading-none">
              <span className={cn(
                "font-serif text-lg font-bold tracking-wide transition-colors duration-500",
                scrolled ? "text-[#1a3d1a]" : "text-white drop-shadow-md"
              )}>
                Crystal
              </span>
              <span className={cn(
                "font-serif text-lg font-bold tracking-wide -mt-0.5 transition-colors duration-500",
                scrolled ? "text-[#2c5f2d]" : "text-[#ffe27a] drop-shadow-md"
              )}>
                Farm House
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "relative px-4 py-2 text-sm font-semibold tracking-wide transition-colors duration-300",
                  scrolled
                    ? active === item.href.slice(1)
                      ? "text-[#2c5f2d]"
                      : "text-[#3a4226] hover:text-[#2c5f2d]"
                    : active === item.href.slice(1)
                      ? "text-[#ffe27a] drop-shadow-md"
                      : "text-white hover:text-[#ffe27a] drop-shadow-md"
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute left-1/2 -bottom-0.5 h-0.5 -translate-x-1/2 transition-all duration-300",
                    scrolled ? "bg-[#2c5f2d]" : "bg-[#ffe27a]",
                    active === item.href.slice(1) ? "w-2/3" : "w-0"
                  )}
                />
              </a>
            ))}
          </nav>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/919999999999?text=Hello%20Crystal%20Farm%20House%2C%20I%27d%20like%20to%20enquire%20about%20availability"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#2c5f2d] px-5 py-2.5 text-sm font-semibold text-[#faf6ec] shadow-md shadow-[#2c5f2d]/20 transition-all duration-300 hover:bg-[#1a3d1a] hover:shadow-lg hover:-translate-y-0.5"
            >
              <Leaf className="h-4 w-4" />
              Book Now
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#fdfaf2] text-[#2c5f2d] shadow-md ring-1 ring-[#e0d6bc]"
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "md:hidden overflow-hidden transition-[max-height,opacity] duration-500 ease-out",
          open ? "max-h-[28rem] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="mx-auto max-w-7xl px-4 pb-6 pt-2 space-y-1 bg-[#faf6ec]/98 backdrop-blur-md border-b border-[#e0d6bc]/60">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                "block rounded-xl px-4 py-3 text-base font-medium transition-colors",
                active === item.href.slice(1)
                  ? "bg-[#97bc62]/15 text-[#2c5f2d]"
                  : "text-[#3a4226] hover:bg-[#efe6cf]/60"
              )}
            >
              {item.label}
            </a>
          ))}
          <a
            href="https://wa.me/919999999999?text=Hello%20Crystal%20Farm%20House%2C%20I%27d%20like%20to%20enquire%20about%20availability"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#2c5f2d] px-4 py-3 text-sm font-semibold text-[#faf6ec]"
          >
            <Leaf className="h-4 w-4" />
            Book via WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
