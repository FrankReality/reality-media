"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionReveal } from "@/components/shared/section-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const designs = [
  { id: 1, file: "Dunkwaj.png", title: "Dunkwaj", category: "Flyers" },
  { id: 2, file: "Reality-IT-Solutions.jpg", title: "Reality IT Solutions", category: "Branding" },
  { id: 3, file: "Untitled-3.jpg", title: "Design Project", category: "Graphics" },
  { id: 4, file: "a3.jpg", title: "Creative Design", category: "Graphics" },
  { id: 5, file: "apostle Ishak favor factor dunkwa.jpg", title: "Apostle Ishak – Favor Factor", category: "Church Flyers" },
  { id: 6, file: "apostle-ishak-church-flyer4.jpg", title: "Apostle Ishak Church Flyer", category: "Church Flyers" },
  { id: 7, file: "boafo-ne-awurade-ad-2.jpg", title: "Boafo Ne Awurade Ad 2", category: "Flyers" },
  { id: 8, file: "boafo-ne-awurade-ad1.jpg", title: "Boafo Ne Awurade Ad 1", category: "Flyers" },
  { id: 9, file: "campusgames.jpg", title: "Campus Games", category: "Event Flyers" },
  { id: 10, file: "jetman-banner.jpg", title: "Jetman Banner", category: "Banners" },
  { id: 11, file: "possession.jpg", title: "Possession", category: "Flyers" },
  { id: 12, file: "rk-catering-services.jpg", title: "RK Catering Services", category: "Branding" },
  { id: 13, file: "sister-nyarko-fast-food.jpg", title: "Sister Nyarko Fast Food", category: "Branding" },
  { id: 14, file: "sobolo-label1.jpg", title: "Sobolo Label", category: "Labels" },
  { id: 15, file: "wedding-inite-card.jpg", title: "Wedding Invite Card", category: "Invitations" },
  { id: 16, file: "wedding-invitation-2.png", title: "Wedding Invitation 2", category: "Invitations" },
  { id: 17, file: "wedding-invitation-design.jpg", title: "Wedding Invitation Design", category: "Invitations" },
  { id: 18, file: "wedding-invite-card.jpg", title: "Wedding Invite", category: "Invitations" },
];

const categories = ["All", "Flyers", "Church Flyers", "Event Flyers", "Banners", "Branding", "Invitations", "Labels", "Graphics"];

export default function GraphicDesignPortfolioPage() {
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = active === "All" ? designs : designs.filter((d) => d.category === active);
  const prev = () => setLightbox((i) => (i! > 0 ? i! - 1 : filtered.length - 1));
  const next = () => setLightbox((i) => (i! < filtered.length - 1 ? i! + 1 : 0));

  return (
    <>
      <section className="relative bg-gradient-to-br from-pink-950 via-rose-900 to-pink-950 py-20 lg:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">Graphic Design Portfolio</h1>
            <p className="text-pink-200/70 max-w-2xl mx-auto text-lg">
              {designs.length} design projects — flyers, banners, branding, invitations & more.
            </p>
            <div className="flex items-center justify-center gap-2 mt-6 text-sm text-pink-300">
              <Link href="/" className="hover:text-white">Home</Link><span>/</span>
              <Link href="/portfolio" className="hover:text-white">Portfolio</Link><span>/</span>
              <span className="text-white">Graphic Design</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4">
          <SectionReveal>
            <SectionHeading badge="Our Work" title="Graphic Design Projects" />
          </SectionReveal>

          <div className="flex items-center gap-2 flex-wrap justify-center mb-10">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setActive(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  active === cat ? "bg-pink-600 text-white shadow-lg" : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200"
                }`}
              >{cat}</button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
            >
              {filtered.map((design, index) => (
                <SectionReveal key={design.id} delay={index * 0.04}>
                  <motion.div whileHover={{ y: -4 }}
                    className="group relative rounded-xl overflow-hidden cursor-pointer bg-gray-100 dark:bg-gray-800 shadow-sm hover:shadow-xl transition-all"
                    onClick={() => setLightbox(index)}
                  >
                    <div className="aspect-[3/4] relative overflow-hidden">
                      <Image
                        src={`/images/portfolio/graphic-design/${design.file}`}
                        alt={design.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors flex items-end opacity-0 group-hover:opacity-100">
                        <div className="p-3 w-full">
                          <p className="text-white text-xs font-semibold truncate">{design.title}</p>
                          <p className="text-white/70 text-xs">{design.category}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </SectionReveal>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="text-center mt-16">
            <Link href="/quotation">
              <Button variant="premium" size="lg">Request a Design</Button>
            </Link>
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
              className="max-w-3xl w-full" onClick={(e) => e.stopPropagation()}
            >
              <div className="relative max-h-[80vh] flex items-center justify-center">
                <Image
                  src={`/images/portfolio/graphic-design/${filtered[lightbox].file}`}
                  alt={filtered[lightbox].title}
                  width={900} height={1200}
                  className="max-h-[80vh] w-auto mx-auto object-contain rounded-xl"
                />
              </div>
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
