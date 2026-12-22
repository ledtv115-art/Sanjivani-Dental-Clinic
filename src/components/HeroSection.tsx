"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, MapPin, Phone } from "lucide-react";
import { CLINIC, HERO_IMAGE } from "@/data/clinic";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function HeroSection() {
  return (
    <section
      id="top"
      className="hero-ambient relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 lg:min-h-[90vh] lg:pt-32 lg:pb-24 flex items-center"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left column — crisp minimal copy & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 xl:col-span-5"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-aquaTeal/25 bg-iceBlue px-4 py-1.5 font-secondary text-[11px] font-bold uppercase tracking-[0.16em] text-medicalBlue sm:text-xs">
            <span className="h-2 w-2 rounded-full bg-aquaTeal" aria-hidden="true" />
            {CLINIC.label}
          </span>

          <h1 className="mt-6 font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-medicalBlue sm:text-5xl lg:text-[3.5rem]">
            Healthy Smiles.
            <br />
            <span className="text-deepNavy">Better Living.</span>
          </h1>

          <p className="mt-5 max-w-lg font-body text-lg leading-relaxed text-deepNavy/75 sm:text-xl">
            {CLINIC.subtitle}
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href="#appointment"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-aquaTeal px-7 py-3.5 font-secondary text-sm font-semibold text-white shadow-float transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#19938f] sm:text-base"
            >
              <Calendar className="h-4 w-4 sm:h-5 sm:w-5" />
              <span>Book an Appointment</span>
            </a>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-deepNavy/15 bg-white px-7 py-3.5 font-secondary text-sm font-semibold text-deepNavy shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-whatsapp hover:bg-whatsapp hover:text-white sm:text-base"
            >
              <WhatsAppIcon className="h-5 w-5 text-whatsapp transition-colors group-hover:text-white" />
              <span>WhatsApp Us</span>
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-medicalBlue/10 pt-6 text-sm text-deepNavy/70">
            <a
              href={CLINIC.phoneHref}
              className="inline-flex items-center gap-2 font-secondary font-semibold text-deepNavy transition-colors hover:text-medicalBlue"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-iceBlue text-medicalBlue">
                <Phone className="h-3.5 w-3.5" />
              </span>
              <span>{CLINIC.phoneDisplay}</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 font-secondary font-medium text-deepNavy/75 transition-colors hover:text-medicalBlue"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-iceBlue text-aquaTeal">
                <MapPin className="h-3.5 w-3.5" />
              </span>
              <span>{CLINIC.shortLocation}</span>
            </a>
          </div>
        </motion.div>

        {/* Right column — dominant cinematic Indian dental visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6 xl:col-span-7"
        >
          <div className="relative mx-auto max-w-2xl lg:max-w-none">
            {/* Soft layered backdrop shape */}
            <div
              className="pointer-events-none absolute -right-4 -top-4 h-full w-full rounded-[2.25rem] bg-gradient-to-br from-iceBlue to-aquaTeal/15 sm:-right-6 sm:-top-6"
              aria-hidden="true"
            />

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border border-white bg-iceBlue shadow-cardHover sm:aspect-[16/12]">
              <Image
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-top sm:object-center"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deepNavy/30 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* Subtle floating glass info pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="absolute -bottom-5 left-4 right-4 flex items-center justify-between gap-4 rounded-2xl border border-white/80 bg-white/95 px-5 py-3.5 shadow-card backdrop-blur-md sm:left-6 sm:right-auto sm:max-w-sm"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-iceBlue text-aquaTeal">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-secondary text-xs font-bold uppercase tracking-wider text-medicalBlue">
                    Visit Our Clinic
                  </p>
                  <p className="font-body text-sm font-medium text-deepNavy">
                    Dhuri Line Road, Azad Nagar, Ludhiana
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
