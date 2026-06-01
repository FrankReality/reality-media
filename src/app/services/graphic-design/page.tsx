"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Palette, ArrowRight } from "lucide-react";
import { SectionReveal } from "@/components/shared/section-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { services } from "@/constants/site";
import { Button } from "@/components/ui/button";

export default function GraphicDesignServicesPage() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-pink-950 via-rose-900 to-pink-950 py-20 lg:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center mb-6">
              <Palette className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">Graphic Design</h1>
            <p className="text-pink-200/70 max-w-2xl mx-auto text-lg">
              Creative graphic design solutions for print, digital, and branding.
            </p>
            <div className="flex items-center justify-center gap-2 mt-6 text-sm text-pink-300">
              <Link href="/" className="hover:text-white">Home</Link><span>/</span>
              <Link href="/services" className="hover:text-white">Services</Link><span>/</span>
              <span className="text-white">Graphic Design</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4">
          <SectionReveal>
            <SectionHeading badge="Graphic Design" title="Creative Design Services" description="From flyers to full brand identities, we design visuals that make an impact." />
          </SectionReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.graphicDesign.map((service, index) => (
              <SectionReveal key={service.slug} delay={index * 0.05}>
                <motion.div whileHover={{ y: -4 }}
                  className="group bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-all h-full"
                >
                  <div className="w-12 h-12 rounded-xl bg-pink-100 dark:bg-pink-900/50 flex items-center justify-center mb-4">
                    <Palette className="w-6 h-6 text-pink-600 dark:text-pink-400" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-pink-600 transition-colors">{service.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{service.description}</p>
                  <Link href="/quotation" className="flex items-center text-sm font-medium text-pink-600 group-hover:gap-2 transition-all">
                    Get Quote <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              </SectionReveal>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/portfolio/graphic-design">
              <Button variant="outline" size="lg" className="mr-4">View Portfolio</Button>
            </Link>
            <Link href="/quotation">
              <Button variant="premium" size="lg">Request a Design <ArrowRight className="w-4 h-4" /></Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
