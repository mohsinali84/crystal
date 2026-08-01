"use client";

import { useEffect, useState } from "react";
import { MessageCircle, X } from "lucide-react";

const WHATSAPP_NUMBER = "923361111669";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Crystal%20Farm%2C%20I%27d%20like%20to%20enquire%20about%20availability`;

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-show the tooltip once after 2.5s, then hide after 5s
  useEffect(() => {
    const t1 = setTimeout(() => setShowTooltip(true), 2500);
    const t2 = setTimeout(() => setShowTooltip(false), 7500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div
      className={`fixed right-4 sm:right-6 bottom-6 z-50 flex items-center gap-3 transition-all duration-500 ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-20 opacity-0 pointer-events-none"
      }`}
    >
      {/* Tooltip / label bubble */}
      <div
        className={`relative hidden sm:block transition-all duration-300 ${
          showTooltip ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4 pointer-events-none"
        }`}
      >
        <button
          type="button"
          onClick={() => setShowTooltip(false)}
          aria-label="Dismiss"
          className="absolute -top-2 -right-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#1a3d1a] text-white shadow"
        >
          <X className="h-3 w-3" />
        </button>
        <div className="rounded-2xl rounded-tr-none bg-white px-4 py-3 shadow-2xl ring-1 ring-[#e0d6bc]">
          <p className="text-xs font-bold text-[#1a3d1a] leading-tight">
            Book via WhatsApp 💬
          </p>
          <p className="text-[11px] text-[#6b6650] mt-0.5">
            Tap to chat with us — we reply fast!
          </p>
        </div>
      </div>

      {/* WhatsApp button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book via WhatsApp"
        onMouseEnter={() => setShowTooltip(true)}
        className="group relative inline-flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-[#25D366]/40 transition-all duration-300 hover:scale-110 hover:bg-[#1ebe5d]"
      >
        {/* Pulsing ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />
        {/* WhatsApp icon */}
        <MessageCircle className="relative h-7 w-7 sm:h-8 sm:w-8" />
        {/* "Book" label badge */}
        <span className="absolute -left-2 -top-1 rounded-full bg-[#f5b800] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#1a3d1a] shadow">
          Book
        </span>
      </a>
    </div>
  );
}
