"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionReveal } from "@/components/shared/section-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const prints = [
  { id: 1, file: "banner.jpg", title: "Banner Printing", category: "Banners" },
  { id: 2, file: "large.jpg", title: "Large Format Print", category: "Large Format" },
  { id: 3, file: "stick.jpg", title: "Sticker Printing", category: "Stickers" },
  { id: 4, file: "sticker.jpg", title: "Custom Stickers", category: "Stickers" },
];

const categories = ["All", "Banners", "Large Format", "Stickers"];

export default function PrintingPortfolioPage() {
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = active === "All" ? prints : prints.filter((p) => p.category === active);
  const prev = () => setLightbox((i) => (i! > 0 ? i! - 1 : filtered.length - 1));
  const next = () => setLightbox((i) => (i! < filtered.length - 1 ? i! + 1 : 0));

  return (
    <>
      <section className="relative bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 py-20 lg:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">Printing Portfolio</h1>
            <p className="text-blue-200/70 max-w-2xl mx-auto text-lg">
              Real printing projects — banners, large format, stickers & more.
            </p>
            <div className="flex items-center justify-center gap-2 mt-6 text-sm text-blue-300">
              <Link href="/" className="hover:text-white">Home</Link><span>/</span>
              <Link href="/portfolio" className="hover:text-white">Portfolio</Link><span>/</span>
              <span className="text-white">Printing</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4">
          <SectionReveal>
            <SectionHeading badge="Our Work" title="Printing Projects" />
          </SectionReveal>

          <div className="flex items-center gap-2 flex-wrap justify-center mb-10">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setActive(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  active === cat ? "bg-blue-600 text-white shadow-lg" : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200"
                }`}
              >{cat}</button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((item, index) => (
                <SectionReveal key={item.id} delay={index * 0.05}>
                  <motion.div whileHover={{ y: -4 }}
                    className="group relative rounded-2xl overflow-hidden cursor-pointer bg-gray-100 dark:bg-gray-800 shadow-sm hover:shadow-xl transition-all"
                    onClick={() => setLightbox(index)}
                  >
                    <div className="aspect-[4/3] relative overflow-hidden">
                      <Image src={`/images/portfolio/printing/${item.file}`} alt={item.title}
                        fill className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-end opacity-0 group-hover:opacity-100">
                        <div className="p-4 w-full">
                          <p className="text-white font-semibold">{item.title}</p>
                          <p className="text-white/70 text-sm">{item.category}</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">{item.category}</span>
                      <h3 className="text-base font-bold text-gray-900 dark:text-white mt-0.5">{item.title}</h3>
                    </div>
                  </motion.div>
                </SectionReveal>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="text-center mt-16">
            <Link href="/quotation"><Button variant="premium" size="lg">Request a Print Quote</Button></Link>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {lightbox !== null && filtered[lightbox] && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button onClick={() => setLightbox(null)} className="absolute top-4 right-4 text-white/70 hover:text-white z-10"><X className="w-8 h-8" /></button>
            <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-4 text-white/70 hover:text-white z-10"><ChevronLeft className="w-10 h-10" /></button>
            <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-4 text-white/70 hover:text-white z-10"><ChevronRight className="w-10 h-10" /></button>
            <motion.div key={lightbox} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}
            >
              <Image src={`/images/portfolio/printing/${filtered[lightbox].file}`} alt={filtered[lightbox].title}
                width={1200} height={900} className="max-h-[80vh] w-auto mx-auto object-contain rounded-xl"
              />
              <div className="text-center mt-3">
                <p className="text-white font-medium">{filtered[lightbox].title}</p>
                <p className="text-gray-400 text-sm">{filtered[lightbox].category} · {lightbox + 1} / {filtered.length}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
