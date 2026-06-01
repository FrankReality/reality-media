"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Video,
  ChevronRight,
  Play,
  ArrowRight,
  Clock,
  Eye,
  Award,
  Film,
} from "lucide-react";
import { SectionReveal } from "@/components/shared/section-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const videoProjects = [
  {
    id: 1,
    title: "Amara & Kofi - Wedding Film",
    category: "Wedding",
    duration: "12:34",
    views: "24K",
    gradient: "from-rose-400 via-pink-500 to-fuchsia-600",
    span: "col-span-1 row-span-1 md:col-span-2 md:row-span-2",
    aspect: "aspect-square",
  },
  {
    id: 2,
    title: "TechStart Ghana - Brand Story",
    category: "Commercial",
    duration: "2:15",
    views: "18K",
    gradient: "from-blue-400 via-indigo-500 to-violet-600",
    span: "col-span-1 row-span-1",
    aspect: "aspect-[4/5]",
  },
  {
    id: 3,
    title: "AfroBeats Music Video",
    category: "Music Video",
    duration: "4:02",
    views: "56K",
    gradient: "from-amber-400 via-orange-500 to-red-500",
    span: "col-span-1 row-span-1",
    aspect: "aspect-[4/5]",
  },
  {
    id: 4,
    title: "Accra Documentary",
    category: "Documentary",
    duration: "28:10",
    views: "32K",
    gradient: "from-emerald-400 via-teal-500 to-cyan-600",
    span: "col-span-1 row-span-1",
    aspect: "aspect-video",
  },
  {
    id: 5,
    title: "Grand Opening Event Coverage",
    category: "Event",
    duration: "8:45",
    views: "12K",
    gradient: "from-purple-400 via-violet-500 to-indigo-600",
    span: "col-span-1 row-span-1",
    aspect: "aspect-video",
  },
  {
    id: 6,
    title: "Social Media Ad Campaign",
    category: "Advertisement",
    duration: "0:30",
    views: "98K",
    gradient: "from-yellow-400 via-amber-500 to-orange-600",
    span: "col-span-1 row-span-1",
    aspect: "aspect-square",
  },
];

const featuredProductions = [
  {
    id: 1,
    title: "The Accra Story - Documentary Feature",
    description:
      "A 45-minute documentary exploring the vibrant culture and entrepreneurial spirit of Accra. Featured at the 2025 African Film Festival.",
    gradient: "from-indigo-500 via-purple-600 to-fuchsia-700",
    duration: "45:20",
    award: "African Film Festival 2025",
  },
  {
    id: 2,
    title: "Brand Rising - Corporate Series",
    description:
      "A 6-part corporate documentary series following the growth of three Ghanaian startups. Produced for a leading tech accelerator.",
    gradient: "from-blue-600 via-cyan-500 to-teal-500",
    duration: "6 x 15 min",
    award: "Best Corporate Series",
  },
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function VideographyPortfolioPage() {
  return (
    <>
      {/* ---- Hero ---- */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-700 via-indigo-800 to-violet-950">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 -left-40 w-[500px] h-[500px] rounded-full bg-purple-400/10 blur-3xl" />
          <div className="absolute bottom-1/4 -right-40 w-[500px] h-[500px] rounded-full bg-indigo-400/10 blur-3xl" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-24">
          {/* Breadcrumb */}
          <nav className="flex items-center justify-center gap-2 text-white/60 text-sm mb-8">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/portfolio" className="hover:text-white transition-colors">
              Portfolio
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white font-medium">Videography</span>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 text-white text-sm font-medium mb-6 backdrop-blur-sm">
              <Video className="w-4 h-4" />
              Videography Portfolio
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Cinematic Stories{" "}
              <span className="bg-gradient-to-r from-yellow-300 to-amber-400 bg-clip-text text-transparent">
                That Move Audiences
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
              From wedding films to commercial productions, we create video
              content that captivates, inspires, and delivers results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ---- Video Grid ---- */}
      <section className="py-16 lg:py-24 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <SectionHeading
              badge="Video Production"
              title="Recent Productions"
              description="A selection of our latest video projects across various genres and formats."
            />
          </SectionReveal>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08 } },
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-auto"
          >
            {videoProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.5 }}
                className={project.span}
              >
                <div className="group relative rounded-2xl overflow-hidden cursor-pointer">
                  {/* Video placeholder */}
                  <div
                    className={`w-full ${project.aspect} bg-gradient-to-br ${project.gradient} transition-transform duration-500 group-hover:scale-105`}
                  />

                  {/* Play button overlay (always visible) */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/25 backdrop-blur-md flex items-center justify-center group-hover:bg-white/40 group-hover:scale-110 transition-all duration-300">
                      <Play className="w-7 h-7 text-white fill-white ml-1" />
                    </div>
                  </div>

                  {/* Bottom info bar */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-12">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-purple-500/80 text-white text-xs font-medium">
                        {project.category}
                      </span>
                      <span className="flex items-center gap-1 text-white/70 text-xs">
                        <Clock className="w-3 h-3" /> {project.duration}
                      </span>
                      <span className="flex items-center gap-1 text-white/70 text-xs">
                        <Eye className="w-3 h-3" /> {project.views}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-white">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ---- Featured Productions ---- */}
      <section className="py-16 lg:py-24 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <SectionHeading
              badge="Featured"
              title="Spotlight Productions"
              description="Our most acclaimed and ambitious projects that pushed creative boundaries."
            />
          </SectionReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredProductions.map((production, index) => (
              <SectionReveal
                key={production.id}
                delay={index * 0.15}
                direction={index === 0 ? "left" : "right"}
              >
                <div className="group relative rounded-2xl overflow-hidden bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl transition-shadow duration-500">
                  {/* Video placeholder */}
                  <div className="relative">
                    <div
                      className={`w-full aspect-video bg-gradient-to-br ${production.gradient} transition-transform duration-500 group-hover:scale-[1.02]`}
                    />
                    {/* Play button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full bg-white/25 backdrop-blur-md flex items-center justify-center group-hover:bg-white/40 group-hover:scale-110 transition-all duration-300">
                        <Play className="w-9 h-9 text-white fill-white ml-1" />
                      </div>
                    </div>
                    {/* Duration badge */}
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/50 text-white text-sm font-medium backdrop-blur-sm">
                      {production.duration}
                    </div>
                    {/* Award badge */}
                    <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/90 text-black text-xs font-semibold">
                      <Award className="w-3.5 h-3.5" />
                      {production.award}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                      {production.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-5">
                      {production.description}
                    </p>
                    <Button variant="premium" size="sm" asChild>
                      <Link href="/contact">
                        <Film className="w-4 h-4" /> Watch Film
                      </Link>
                    </Button>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Stats Strip ---- */}
      <section className="py-16 bg-gradient-to-r from-purple-600 via-indigo-600 to-violet-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { label: "Videos Produced", value: "500+" },
              { label: "Total Views", value: "2M+" },
              { label: "Film Festivals", value: "12" },
              { label: "Happy Clients", value: "200+" },
            ].map((stat, i) => (
              <SectionReveal key={stat.label} delay={i * 0.1}>
                <div className="text-3xl lg:text-4xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-white/70 text-sm">{stat.label}</div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---- CTA ---- */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <SectionReveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Ready to Tell Your Story?
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg mb-8 max-w-xl mx-auto">
              From concept to final cut, our videography team brings your vision
              to life with cinematic quality.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="premium" size="lg" asChild>
                <Link href="/booking">Book a Shoot</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/contact">
                  Discuss Your Project <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </Button>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
