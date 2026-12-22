"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/clinic";

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex]);

  const activeItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section id="gallery" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="font-secondary text-xs font-bold uppercase tracking-[0.2em] text-aquaTeal">
            Our Dental Gallery
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-medicalBlue sm:text-4xl">
            Moments of Care & Healthy Smiles
          </h2>
          <p className="mt-4 font-body text-base text-deepNavy/70 sm:text-lg">
            A visual glimpse into calm dental spaces, warm consultations, and family
            oral wellness.
          </p>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="mt-14 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {GALLERY_ITEMS.map((item, index) => {
            const aspectClass =
              item.aspect === "tall"
                ? "aspect-[3/4]"
                : item.aspect === "wide"
                  ? "aspect-[4/3]"
                  : "aspect-square";

            return (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
                onClick={() => setSelectedIndex(index)}
                className="group relative block w-full break-inside-avoid overflow-hidden rounded-[1.75rem] bg-iceBlue text-left shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-aquaTeal"
                aria-label={`View ${item.title}`}
              >
                <div className={`relative w-full ${aspectClass}`}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={`object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
                      item.id === "oral-wellness" || item.id === "treatment-environment"
                        ? "object-center"
                        : "object-top"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deepNavy/75 via-deepNavy/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-deepNavy opacity-0 shadow-soft backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 translate-y-2 p-5 text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="font-secondary text-[11px] font-bold uppercase tracking-[0.16em] text-iceBlue">
                      {item.category}
                    </p>
                    <p className="mt-0.5 font-heading text-base font-bold">
                      {item.title}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Interactive Lightbox */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-deepNavy/90 p-4 backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close gallery preview"
              className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
            >
              <X className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex(
                  (selectedIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                );
              }}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length);
              }}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-deepNavy shadow-2xl"
            >
              <div className="relative aspect-[4/3] w-full max-h-[75vh] sm:aspect-[16/10]">
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-contain bg-deepNavy"
                />
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-white/10 px-6 py-4 text-white">
                <div>
                  <p className="font-secondary text-[11px] font-bold uppercase tracking-[0.16em] text-aquaTeal">
                    {activeItem.category}
                  </p>
                  <p className="font-heading text-base font-bold">
                    {activeItem.title}
                  </p>
                </div>
                <span className="font-secondary text-xs text-white/70">
                  {selectedIndex + 1} / {GALLERY_ITEMS.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
