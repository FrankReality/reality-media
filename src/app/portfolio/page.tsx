"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, ArrowRight, Grid3X3 } from "lucide-react";
import { SectionReveal } from "@/components/shared/section-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { portfolioCategories } from "@/constants/site";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const filters = ["All", ...portfolioCategories] as const;

const portfolioItems = [
  {
    id: 1,
    title: "Luxe Wedding Collection",
    category: "Photography",
    href: "/portfolio/photography",
    gradient: "from-amber-400 via-orange-500 to-red-500",
    featured: true,
    span: "col-span-1 row-span-1 md:col-span-2 md:row-span-2",
    aspect: "aspect-square",
  },
  {
    id: 2,
    title: "TechCorp Brand Identity",
    category: "Branding",
    href: "/portfolio",
    gradient: "from-blue-500 via-indigo-500 to-purple-600",
    featured: false,
    span: "col-span-1 row-span-1",
    aspect: "aspect-[4/5]",
  },
  {
    id: 3,
    title: "Sunset Music Festival",
    category: "Videography",
    href: "/portfolio/videography",
    gradient: "from-purple-500 via-pink-500 to-rose-500",
    featured: false,
    span: "col-span-1 row-span-1",
    aspect: "aspect-[4/5]",
  },
  {
    id: 4,
    title: "Urban Eats Website",
    category: "Web Design",
    href: "/portfolio/web-design",
    gradient: "from-emerald-400 via-teal-500 to-cyan-500",
    featured: false,
    span: "col-span-1 row-span-1",
    aspect: "aspect-video",
  },
  {
    id: 5,
    title: "Premium Business Cards",
    category: "Printing",
    href: "/portfolio",
    gradient: "from-yellow-400 via-amber-500 to-orange-600",
    featured: false,
    span: "col-span-1 row-span-1",
    aspect: "aspect-square",
  },
  {
    id: 6,
    title: "Metro Billboard Campaign",
    category: "Advertising Campaigns",
    href: "/portfolio",
    gradient: "from-blue-600 via-cyan-500 to-teal-400",
    featured: false,
    span: "col-span-1 row-span-1 md:col-span-2",
    aspect: "aspect-video",
  },
  {
    id: 7,
    title: "Fashion Editorial Series",
    category: "Photography",
    href: "/portfolio/photography",
    gradient: "from-fuchsia-500 via-purple-600 to-indigo-700",
    featured: false,
    span: "col-span-1 row-span-1",
    aspect: "aspect-[4/5]",
  },
  {
    id: 8,
    title: "Corporate Brand Refresh",
    category: "Branding",
    href: "/portfolio",
    gradient: "from-slate-600 via-blue-700 to-indigo-800",
    featured: false,
    span: "col-span-1 row-span-1",
    aspect: "aspect-[4/5]",
  },
  {
    id: 9,
    title: "E-Commerce Platform",
    category: "Web Design",
    href: "/portfolio/web-design",
    gradient: "from-teal-400 via-emerald-500 to-green-600",
    featured: false,
    span: "col-span-1 row-span-1",
    aspect: "aspect-video",
  },
  {
    id: 10,
    title: "Documentary Feature Film",
    category: "Videography",
    href: "/portfolio/videography",
    gradient: "from-indigo-500 via-violet-600 to-purple-700",
    featured: false,
    span: "col-span-1 row-span-1",
    aspect: "aspect-square",
  },
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const filtered =
    activeFilter === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeFilter);

  return (
    <>
      {/* ---- Hero ---- */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950">
        {/* Decorative orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-yellow-500/10 blur-3xl" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white/90 text-sm font-medium mb-6 backdrop-blur-sm">
              Our Portfolio
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Creative Work That{" "}
              <span className="bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent">
                Speaks Volumes
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
              Explore our collection of premium projects across photography,
              videography, branding, printing, web design, and advertising.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ---- Filters + Grid ---- */}
      <section className="py-16 lg:py-24 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <SectionHeading
              badge="Featured Projects"
              title="Browse Our Work"
              description="Filter by category to find inspiration for your next project."
            />
          </SectionReveal>

          {/* Filter tabs */}
          <SectionReveal delay={0.15}>
            <div className="flex flex-wrap justify-center gap-2 mb-14">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeFilter === filter
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-600/25"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </SectionReveal>

          {/* Masonry-style grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-auto"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className={`${item.span}`}
                >
                  <Link href={item.href} className="group block relative rounded-2xl overflow-hidden">
                    {/* Image placeholder */}
                    <div
                      className={`w-full ${item.aspect} bg-gradient-to-br ${item.gradient} transition-transform duration-500 group-hover:scale-105`}
                    />

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-end p-6">
                      <span className="inline-block self-start px-3 py-1 rounded-full bg-white/20 text-white text-xs font-medium mb-3 backdrop-blur-sm">
                        {item.category}
                      </span>
                      <h3 className="text-lg font-bold text-white mb-2">
                        {item.title}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 text-sm text-yellow-400 font-medium">
                        View Project{" "}
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>

                    {/* Always-visible category badge (top-left) */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="px-3 py-1 rounded-full bg-black/40 text-white text-xs font-medium backdrop-blur-sm">
                        {item.category}
                      </span>
                    </div>

                    {/* Eye icon (top-right) */}
                    <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <Eye className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty state */}
          <AnimatePresence>
            {filtered.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-20"
              >
                <Grid3X3 className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400 text-lg">
                  No projects found for this category.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ---- CTA ---- */}
      <section className="py-20 bg-gradient-to-br from-blue-900 via-blue-950 to-indigo-950 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-yellow-500/5 blur-3xl" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <SectionReveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Have a Project in Mind?
            </h2>
            <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
              Let us bring your vision to life. Get in touch for a free
              consultation and quote.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="gold" size="lg" asChild>
                <Link href="/contact">Start Your Project</Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white/10"
                asChild
              >
                <Link href="/quotation">Request a Quote</Link>
              </Button>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
