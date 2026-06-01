"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Video, ArrowRight, Play } from "lucide-react";
import { SectionReveal } from "@/components/shared/section-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { services } from "@/constants/site";
import { Button } from "@/components/ui/button";

export default function VideographyServicesPage() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-purple-950 via-purple-900 to-indigo-950 py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute bottom-10 left-20 w-72 h-72 bg-purple-400 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center mb-6">
              <Video className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">Videography</h1>
            <p className="text-purple-200/70 max-w-2xl mx-auto text-lg">
              Cinematic videography and production services for every occasion.
            </p>
            <div className="flex items-center justify-center gap-2 mt-6 text-sm text-purple-300">
              <Link href="/" className="hover:text-white">Home</Link><span>/</span>
              <Link href="/services" className="hover:text-white">Services</Link><span>/</span>
              <span className="text-white">Videography</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4">
          <SectionReveal>
            <SectionHeading
              badge="Videography Services"
              title="Cinematic Video Production"
              description="From concept to final cut, we create videos that captivate and convert."
            />
          </SectionReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.videography.map((service, index) => (
              <SectionReveal key={service.slug} delay={index * 0.05}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="group bg-gray-50 dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-all h-full"
                >
                  <div className="aspect-[16/10] bg-gradient-to-br from-purple-100 to-indigo-100 dark:from-purple-900/30 dark:to-indigo-900/30 flex items-center justify-center relative">
                    <Video className="w-12 h-12 text-purple-400/50" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-14 h-14 rounded-full bg-white/90 dark:bg-gray-900/90 flex items-center justify-center shadow-lg">
                        <Play className="w-6 h-6 text-purple-600 ml-0.5" />
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{service.description}</p>
                    <Link href="/booking" className="flex items-center text-sm font-medium text-purple-600 group-hover:gap-2 transition-all">
                      Book Now <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              </SectionReveal>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/booking">
              <Button variant="premium" size="lg">Book Videography Services <ArrowRight className="w-4 h-4" /></Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
