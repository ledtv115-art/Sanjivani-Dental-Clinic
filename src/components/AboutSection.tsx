"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { HeartHandshake, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { ABOUT_IMAGE, CLINIC } from "@/data/clinic";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Oral Health First",
    text: "Thoughtful guidance focused on everyday hygiene and long-term comfort.",
  },
  {
    icon: HeartHandshake,
    title: "Patient Comfort",
    text: "A calm, supportive atmosphere designed to put every visitor at ease.",
  },
  {
    icon: Sparkles,
    title: "Personalised Care",
    text: "Individual consultations tailored to your concerns and family needs.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="bg-iceBlue py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Visual column */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-card">
            <Image
              src={ABOUT_IMAGE.src}
              alt={ABOUT_IMAGE.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-secondary text-xs font-semibold text-deepNavy shadow-soft sm:absolute sm:-bottom-5 sm:right-6 sm:mt-0">
            <span className="h-2.5 w-2.5 rounded-full bg-aquaTeal" aria-hidden="true" />
            <span>{CLINIC.shortLocation}</span>
          </div>
        </motion.div>

        {/* Copy column — concise, warm, strictly no unverified claims */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <span className="font-secondary text-xs font-bold uppercase tracking-[0.2em] text-aquaTeal">
            About Our Clinic
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-medicalBlue sm:text-4xl">
            Gentle, Thoughtful Dental Care in Ludhiana
          </h2>
          <p className="mt-5 font-body text-base leading-relaxed text-deepNavy/80 sm:text-lg">
            At <strong className="font-semibold text-deepNavy">{CLINIC.name}</strong>, we
            welcome individuals and families across Azad Nagar and Ludhiana with a calm,
            respectful approach to everyday oral health. We believe good dental visits
            begin with listening carefully, explaining options clearly, and keeping your
            comfort at the centre of every consultation.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white p-4 shadow-soft transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-iceBlue text-medicalBlue">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 font-heading text-sm font-bold text-deepNavy">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-body text-xs leading-relaxed text-deepNavy/70">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#appointment"
              className="inline-flex items-center justify-center rounded-full bg-medicalBlue px-6 py-3 font-secondary text-sm font-semibold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-deepNavy"
            >
              Schedule a Visit
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-secondary text-sm font-semibold text-deepNavy shadow-soft transition-all hover:-translate-y-0.5 hover:text-medicalBlue"
            >
              <MessageCircle className="h-4 w-4 text-aquaTeal" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
