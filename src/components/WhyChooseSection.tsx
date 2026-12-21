"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ClipboardCheck,
  HeartHandshake,
  ShieldCheck,
  Smile,
  Users,
} from "lucide-react";
import { CLINIC, WHY_CHOOSE_IMAGE, WHY_CHOOSE_POINTS } from "@/data/clinic";

const ICON_MAP = {
  HeartHandshake,
  ClipboardCheck,
  Users,
  ShieldCheck,
  Smile,
};

export function WhyChooseSection() {
  return (
    <section id="why-us" className="bg-iceBlue py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Copy & 5 pillars */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="order-2 lg:order-1 lg:col-span-7"
        >
          <span className="font-secondary text-xs font-bold uppercase tracking-[0.2em] text-aquaTeal">
            Why Choose Us
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-medicalBlue sm:text-4xl">
            Why Choose {CLINIC.name}
          </h2>
          <p className="mt-4 max-w-xl font-body text-base text-deepNavy/75 sm:text-lg">
            We focus on the essentials that matter most during every dental visit: clarity,
            cleanliness, warmth, and respect for your comfort.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {WHY_CHOOSE_POINTS.map((point, index) => {
              const Icon = ICON_MAP[point.icon];
              return (
                <motion.div
                  key={point.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className={`flex gap-4 rounded-2xl border border-white bg-white/95 p-5 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card ${
                    index === WHY_CHOOSE_POINTS.length - 1 ? "sm:col-span-2" : ""
                  }`}
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-medicalBlue/10 to-aquaTeal/15 text-medicalBlue">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-bold text-deepNavy">
                      {point.title}
                    </h3>
                    <p className="mt-1 font-body text-sm leading-relaxed text-deepNavy/70">
                      {point.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Tall authentic Indian family visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="order-1 lg:order-2 lg:col-span-5"
        >
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div
              className="pointer-events-none absolute -bottom-4 -left-4 h-full w-full rounded-[2.25rem] bg-gradient-to-tr from-aquaTeal/20 to-medicalBlue/15"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border-4 border-white bg-[#a7b0b9] shadow-cardHover">
              <Image
                src={WHY_CHOOSE_IMAGE.src}
                alt={WHY_CHOOSE_IMAGE.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-top"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-deepNavy/65 via-deepNavy/20 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-5 bottom-5 text-white">
                <p className="font-secondary text-[11px] font-bold uppercase tracking-[0.18em] text-iceBlue">
                  Family-Friendly Care
                </p>
                <p className="mt-1 font-heading text-lg font-bold leading-snug">
                  Comfort and care for every generation.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
