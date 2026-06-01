"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionReveal } from "@/components/shared/section-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const folders = [
  { slug: "bday", label: "Birthday", category: "Events" },
  { slug: "instagram", label: "Instagram", category: "Social Media" },
  { slug: "joe", label: "Joe", category: "Portraits" },
  { slug: "kakra-photoso", label: "Kakra", category: "Portraits" },
  { slug: "linds-sis", label: "Linds Sis", category: "Portraits" },
  { slug: "man-phgotoshoot", label: "Men's Shoot", category: "Portraits" },
  { slug: "mine", label: "Studio", category: "Studio" },
  { slug: "post", label: "Post Production", category: "Editing" },
  { slug: "prewedding", label: "Pre-Wedding", category: "Weddings" },
  { slug: "steve", label: "Steve", category: "Portraits" },
  { slug: "akro-edits", label: "Akro Edits", category: "Editing" },
  { slug: "char", label: "Char", category: "Portraits" },
  { slug: "edita", label: "Edita", category: "Editing" },
  { slug: "edits", label: "Edits", category: "Editing" },
  { slug: "editsss", label: "Creative Edits", category: "Editing" },
  { slug: "grad", label: "Graduation", category: "Events" },
  { slug: "instagram-post", label: "Instagram Posts", category: "Social Media" },
  { slug: "kid-bday", label: "Kids Birthday", category: "Events" },
  { slug: "mtzion", label: "Mt. Zion", category: "Events" },
  { slug: "photoshoot", label: "Photoshoot", category: "Studio" },
  { slug: "pic-edits", label: "Pic Edits", category: "Editing" },
  { slug: "shoot", label: "Shoot", category: "Studio" },
];

const allPhotos = folders.flatMap((folder) =>
  [0, 1, 2].map((i) => ({
    id: `${folder.slug}-${i}`,
    src: `/images/portfolio/photography/${folder.slug}/${i}.jpg`,
    folder: folder.label,
    category: folder.category,
  }))
);

const categories = ["All", "Portraits", "Weddings", "Events", "Studio", "Editing", "Social Media"];

export default function PhotographyPortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeCategory === "All" ? allPhotos : allPhotos.filter((p) => p.category === activeCategory);
  const prev = () => setLightboxIndex((i) => (i! > 0 ? i! - 1 : filtered.length - 1));
  const next = () => setLightboxIndex((i) => (i! < filtered.length - 1 ? i! + 1 : 0));

  return (
    <>
      <section className="relative bg-gradient-to-br from-amber-950 via-orange-900 to-amber-950 py-20 lg:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">Photography Portfolio</h1>
            <p className="text-amber-200/70 max-w-2xl mx-auto text-lg">
              {allPhotos.length}+ photos across {folders.length} shoots — portraits, weddings, events & more.
            </p>
            <div className="flex items-center justify-center gap-2 mt-6 text-sm text-amber-300">
              <Link href="/" className="hover:text-white">Home</Link><span>/</span>
              <Link href="/portfolio" className="hover:text-white">Portfolio</Link><span>/</span>
              <span className="text-white">Photography</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4">
          <SectionReveal>
            <SectionHeading badge="Our Work" title="Photography Projects" />
          </SectionReveal>

          <div className="flex items-center gap-2 flex-wrap justify-center mb-10">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat ? "bg-amber-600 text-white shadow-lg" : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200"
                }`}
              >{cat}</button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={activeCategory} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="columns-2 sm:columns-3 lg:columns-4 gap-3 space-y-3"
            >
              {filtered.map((photo, index) => (
                <motion.div key={photo.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.02 }}
                  className="break-inside-avoid group relative rounded-xl overflow-hidden cursor-pointer bg-gray-100 dark:bg-gray-800"
                  onClick={() => setLightboxIndex(index)}
                >
                  <Image src={photo.src} alt={photo.folder} width={400} height={500}
                    className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-end opacity-0 group-hover:opacity-100">
                    <div className="p-3">
                      <p className="text-white text-xs font-medium">{photo.folder}</p>
                      <p className="text-white/70 text-xs">{photo.category}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="text-center mt-16">
            <Link href="/booking"><Button variant="premium" size="lg">Book a Photography Session</Button></Link>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {lightboxIndex !== null && filtered[lightboxIndex] && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setLightboxIndex(null)}
          >
            <button onClick={() => setLightboxIndex(null)} className="absolute top-4 right-4 text-white/70 hover:text-white z-10"><X className="w-8 h-8" /></button>
            <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-4 text-white/70 hover:text-white z-10"><ChevronLeft className="w-10 h-10" /></button>
            <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-4 text-white/70 hover:text-white z-10"><ChevronRight className="w-10 h-10" /></button>
            <motion.div key={lightboxIndex} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}
            >
              <Image src={filtered[lightboxIndex].src} alt={filtered[lightboxIndex].folder}
                width={1200} height={900} className="max-h-[80vh] w-auto mx-auto object-contain rounded-xl"
              />
              <div className="text-center mt-3">
                <p className="text-white font-medium">{filtered[lightboxIndex].folder}</p>
                <p className="text-gray-400 text-sm">{filtered[lightboxIndex].category} · {lightboxIndex + 1} / {filtered.length}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
