"use client";

import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl();

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 md:bottom-7 md:right-7">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Sanjivani Dental Clinic on WhatsApp"
        className="group relative flex items-center justify-center"
      >
        <span className="pointer-events-none absolute right-[calc(100%+12px)] hidden whitespace-nowrap rounded-full bg-deepNavy px-3.5 py-2 font-secondary text-xs font-semibold text-white opacity-0 shadow-card transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 md:inline-block md:translate-x-2">
          Chat with Our Clinic
        </span>
        <span className="whatsapp-pulse relative flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_10px_28px_-4px_rgba(37,211,102,0.55)] transition-transform duration-200 hover:scale-110 active:scale-95 md:h-[60px] md:w-[60px]">
          <WhatsAppIcon className="h-7 w-7 md:h-8 md:w-8" />
        </span>
      </a>
    </div>
  );
}
