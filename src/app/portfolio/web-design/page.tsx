"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionReveal } from "@/components/shared/section-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "Acdro",
    category: "Corporate",
    image: "/images/portfolio/web-design/Acdro.jpg",
  },
  {
    id: 2,
    title: "Belvick GH",
    category: "Corporate",
    image: "/images/portfolio/web-design/belvickghmockup.jpg",
  },
  {
    id: 3,
    title: "Expert Home Care",
    category: "Corporate",
    image: "/images/portfolio/web-design/experthomecaremockup.jpg",
  },
  {
    id: 4,
    title: "Frankennin",
    category: "Portfolio",
    image: "/images/portfolio/web-design/frankennin.png",
  },
  {
    id: 5,
    title: "GHTainment",
    category: "Entertainment",
    image: "/images/portfolio/web-design/ghtainment.jpg",
  },
  {
    id: 6,
    title: "GHTainment Mockup",
    category: "Entertainment",
    image: "/images/portfolio/web-design/ghtainmentmockup.jpg",
  },
  {
    id: 7,
    title: "Goldline Logistics",
    category: "Corporate",
    image: "/images/portfolio/web-design/goldline-logisticswebsite-mockup-2-devices.png",
  },
  {
    id: 8,
    title: "Kelvin Aryee",
    category: "Portfolio",
    image: "/images/portfolio/web-design/kelvinaryeemockup.jpg",
  },
  {
    id: 9,
    title: "Movies Haven",
    category: "Entertainment",
    image: "/images/portfolio/web-design/movieshavenmockup.jpg",
  },
  {
    id: 10,
    title: "Reality Graphx",
    category: "Portfolio",
    image: "/images/portfolio/web-design/realitygraphxmockup.jpg",
  },
];

const categories = ["All", "Corporate", "Portfolio", "Entertainment"];

export default function WebDesignPortfolioPage() {
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  const lightboxProject = lightbox !== null ? filtered[lightbox] : null;
  const prev = () => setLightbox((i) => (i! > 0 ? i! - 1 : filtered.length - 1));
  const next = () => setLightbox((i) => (i! < filtered.length - 1 ? i! + 1 : 0));

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-emerald-950 via-teal-900 to-emerald-950 py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-20 w-72 h-72 bg-green-400 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">Web Design Portfolio</h1>
            <p className="text-emerald-200/70 max-w-2xl mx-auto text-lg">
              Real websites we&apos;ve designed and built for our clients.
            </p>
            <div className="flex items-center justify-center gap-2 mt-6 text-sm text-emerald-300">
              <Link href="/" className="hover:text-white">Home</Link><span>/</span>
              <Link href="/portfolio" className="hover:text-white">Portfolio</Link><span>/</span>
              <span className="text-white">Web Design</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4">
          <SectionReveal>
            <SectionHeading badge="Our Work" title="Web Design Projects" description={`${projects.length} websites designed and delivered for clients across Ghana and beyond.`} />
          </SectionReveal>

          {/* Filters */}
          <div className="flex items-center gap-2 flex-wrap justify-center mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  active === cat
                    ? "bg-emerald-600 text-white shadow-lg"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((project, index) => (
                <SectionReveal key={project.id} delay={index * 0.05}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="group relative rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-900 shadow-md hover:shadow-xl transition-all cursor-pointer"
                    onClick={() => setLightbox(index)}
                  >
                    <div className="aspect-[16/10] relative overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <div className="bg-white/90 dark:bg-gray-900/90 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2">
                          <ExternalLink className="w-4 h-4" /> View Project
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">{project.category}</span>
                      <h3 className="text-base font-bold text-gray-900 dark:text-white mt-0.5">{project.title}</h3>
                    </div>
                  </motion.div>
                </SectionReveal>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* CTA */}
          <div className="text-center mt-16">
            <Link href="/quotation">
              <Button variant="premium" size="lg">Start Your Web Project</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button onClick={() => setLightbox(null)} className="absolute top-4 right-4 text-white/70 hover:text-white">
              <X className="w-8 h-8" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-4 text-white/70 hover:text-white">
              <ChevronLeft className="w-10 h-10" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-4 text-white/70 hover:text-white">
              <ChevronRight className="w-10 h-10" />
            </button>
            <motion.div
              key={lightboxProject.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden">
                <Image
                  src={lightboxProject.image}
                  alt={lightboxProject.title}
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </div>
              <div className="text-center mt-4">
                <p className="text-white font-semibold text-lg">{lightboxProject.title}</p>
                <p className="text-gray-400 text-sm">{lightboxProject.category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
