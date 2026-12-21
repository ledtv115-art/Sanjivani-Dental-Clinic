"use client";

import { motion } from "framer-motion";
import { Calendar, ExternalLink, MapPin, Navigation, Phone } from "lucide-react";
import { CLINIC } from "@/data/clinic";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function ContactSection() {
  return (
    <section id="contact" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="font-secondary text-xs font-bold uppercase tracking-[0.2em] text-aquaTeal">
            Visit & Contact
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-medicalBlue sm:text-4xl">
            Find {CLINIC.name}
          </h2>
          <p className="mt-4 font-body text-base text-deepNavy/70 sm:text-lg">
            Conveniently located opposite Baba Balak Nath Mandir on Dhuri Line Road,
            Azad Nagar, Ludhiana.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact details card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between rounded-[2rem] border border-iceBlue bg-gradient-to-br from-white to-iceBlue/55 p-7 shadow-card sm:p-9 lg:col-span-5"
          >
            <div>
              <h3 className="font-heading text-2xl font-bold text-deepNavy">
                {CLINIC.name}
              </h3>
              <p className="mt-1 font-secondary text-xs font-bold uppercase tracking-[0.16em] text-aquaTeal">
                {CLINIC.category} &middot; {CLINIC.city}, {CLINIC.state}
              </p>

              <div className="mt-7 space-y-5">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-medicalBlue shadow-soft">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-secondary text-xs font-bold uppercase tracking-wider text-deepNavy/55">
                      Address
                    </p>
                    <p className="mt-1 font-body text-sm leading-relaxed text-deepNavy sm:text-[15px]">
                      {CLINIC.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-aquaTeal shadow-soft">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-secondary text-xs font-bold uppercase tracking-wider text-deepNavy/55">
                      Phone / WhatsApp
                    </p>
                    <a
                      href={CLINIC.phoneHref}
                      className="mt-1 inline-block font-heading text-lg font-bold text-medicalBlue transition-colors hover:text-deepNavy"
                    >
                      {CLINIC.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <a
                href={CLINIC.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-medicalBlue px-5 py-3.5 font-secondary text-sm font-semibold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-deepNavy"
              >
                <Phone className="h-4 w-4" />
                <span>Call Now</span>
              </a>

              <a
                href={CLINIC.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-medicalBlue/25 bg-white px-5 py-3.5 font-secondary text-sm font-semibold text-deepNavy shadow-soft transition-all hover:-translate-y-0.5 hover:border-aquaTeal hover:text-medicalBlue"
              >
                <Navigation className="h-4 w-4 text-aquaTeal" />
                <span>Get Directions</span>
              </a>

              <a
                href="#appointment"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-aquaTeal px-5 py-3.5 font-secondary text-sm font-semibold text-white shadow-float transition-all hover:-translate-y-0.5 hover:bg-[#19938f]"
              >
                <Calendar className="h-4 w-4" />
                <span>Book Appointment</span>
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3.5 font-secondary text-sm font-semibold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-[#1eb958]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </motion.div>

          {/* Interactive Google Maps panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="relative overflow-hidden rounded-[2rem] border border-iceBlue bg-iceBlue shadow-card lg:col-span-7"
          >
            <iframe
              title="Sanjivani Dental Clinic Location on Google Maps"
              src={CLINIC.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[360px] w-full border-0 sm:h-[420px] lg:h-full lg:min-h-[420px]"
              allowFullScreen
            />
            <a
              href={CLINIC.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 font-secondary text-xs font-bold text-deepNavy shadow-card transition-colors hover:bg-medicalBlue hover:text-white"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
