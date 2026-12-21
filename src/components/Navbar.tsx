"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { CLINIC } from "@/data/clinic";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { ClinicLogo } from "./ClinicLogo";
import { WhatsAppIcon } from "./WhatsAppIcon";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-iceBlue bg-white/95 py-3 shadow-[0_6px_28px_-14px_rgba(23,59,92,0.16)] backdrop-blur-md"
            : "bg-white/80 py-4 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-aquaTeal rounded-xl"
            aria-label={`${CLINIC.name} Home`}
          >
            <ClinicLogo />
          </a>

          <nav
            className="hidden items-center gap-7 lg:flex"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-secondary text-sm font-semibold text-deepNavy/80 transition-colors hover:text-medicalBlue"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={CLINIC.phoneHref}
              className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 font-secondary text-sm font-semibold text-deepNavy transition-colors hover:bg-iceBlue hover:text-medicalBlue"
            >
              <Phone className="h-4 w-4 text-medicalBlue" />
              <span>{CLINIC.phoneDisplay}</span>
            </a>
            <a
              href="#appointment"
              className="inline-flex items-center justify-center rounded-full bg-aquaTeal px-5 py-2.5 font-secondary text-sm font-semibold text-white shadow-float transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#19938f]"
            >
              Book Appointment
            </a>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <a
              href={CLINIC.phoneHref}
              aria-label={`Call ${CLINIC.name}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-iceBlue text-medicalBlue transition-colors hover:bg-medicalBlue hover:text-white"
            >
              <Phone className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-iceBlue bg-white text-deepNavy transition-colors hover:bg-iceBlue"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-deepNavy/40 backdrop-blur-sm md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-[82%] max-w-xs flex-col bg-white p-6 shadow-2xl"
              aria-label="Mobile Navigation"
            >
              <div className="flex items-center justify-between border-b border-iceBlue pb-5">
                <ClinicLogo />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-iceBlue text-deepNavy"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-3 font-secondary text-base font-semibold text-deepNavy transition-colors hover:bg-iceBlue hover:text-medicalBlue"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#appointment"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 font-secondary text-base font-semibold text-medicalBlue transition-colors hover:bg-iceBlue"
                >
                  Book an Appointment
                </a>
              </nav>

              <div className="mt-auto space-y-3 border-t border-iceBlue pt-5">
                <a
                  href={CLINIC.phoneHref}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-medicalBlue/25 bg-iceBlue px-4 py-3 font-secondary text-sm font-semibold text-deepNavy"
                >
                  <Phone className="h-4 w-4 text-medicalBlue" />
                  <span>{CLINIC.phoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-4 py-3 font-secondary text-sm font-semibold text-white shadow-soft"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
