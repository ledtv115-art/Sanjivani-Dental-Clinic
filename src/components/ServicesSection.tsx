"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ACTIVE_SERVICES, CLINIC } from "@/data/clinic";
import { buildServiceEnquiryUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function ServicesSection() {
  return (
    <section id="services" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="font-secondary text-xs font-bold uppercase tracking-[0.2em] text-aquaTeal">
            Our Dental Services
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-medicalBlue sm:text-4xl">
            Care Tailored for Every Smile
          </h2>
          <p className="mt-4 font-body text-base text-deepNavy/70 sm:text-lg">
            Explore our range of general and family dental care categories. Contact us
            directly on WhatsApp to confirm availability and consultation timings.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {ACTIVE_SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
              className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-iceBlue bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-cardHover"
            >
              {/* Dominant image area (visual-first design) */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-iceBlue">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={`object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
                    service.imagePosition === "center" ? "object-center" : "object-top"
                  }`}
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deepNavy/20 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40"
                  aria-hidden="true"
                />
              </div>

              {/* Minimal clean content */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-heading text-lg font-bold text-deepNavy transition-colors group-hover:text-medicalBlue">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 font-body text-sm leading-relaxed text-deepNavy/70">
                  {service.shortDescription}
                </p>

                <a
                  href={buildServiceEnquiryUrl(service.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-iceBlue px-4 py-3 font-secondary text-sm font-semibold text-deepNavy transition-all duration-200 hover:bg-aquaTeal hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4 text-whatsapp transition-colors group-hover/btn:text-white" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-xl text-center font-body text-xs text-deepNavy/55">
          Service availability may vary. Please call or WhatsApp{" "}
          <a
            href={CLINIC.phoneHref}
            className="font-semibold text-medicalBlue hover:underline"
          >
            {CLINIC.phoneDisplay}
          </a>{" "}
          to confirm specific treatments before your visit.
        </p>
      </div>
    </section>
  );
}
