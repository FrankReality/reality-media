"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Printer, ArrowRight } from "lucide-react";
import Image from "next/image";
import { SectionReveal } from "@/components/shared/section-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { services } from "@/constants/site";
import { Button } from "@/components/ui/button";

const printingServices = services.printing;

// Map service slugs to real portfolio images where available
const serviceImages: Record<string, string> = {
  "flex-banner-printing": "/images/portfolio/printing/banner.jpg",
  "large-format-printing": "/images/portfolio/printing/large.jpg",
  "sticker-printing": "/images/portfolio/printing/sticker.jpg",
  "billboard-printing": "/images/portfolio/printing/large.jpg",
  "roll-up-banners": "/images/portfolio/printing/banner.jpg",
  "vehicle-branding": "/images/portfolio/printing/stick.jpg",
  "event-branding": "/images/portfolio/printing/banner.jpg",
  "outdoor-advertising": "/images/portfolio/printing/large.jpg",
};

export default function PrintingServicesPage() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 py-20 lg:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center mb-6">
              <Printer className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">Printing & Branding</h1>
            <p className="text-blue-200/70 max-w-2xl mx-auto text-lg">
              Premium printing and branding solutions for every business need.
            </p>
            <div className="flex items-center justify-center gap-2 mt-6 text-sm text-blue-300">
              <Link href="/" className="hover:text-white">Home</Link><span>/</span>
              <Link href="/services" className="hover:text-white">Services</Link><span>/</span>
              <span className="text-white">Printing & Branding</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Portfolio preview strip */}
      <section className="bg-gray-950 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-4 gap-3">
            {["banner.jpg","large.jpg","stick.jpg","sticker.jpg"].map((img) => (
              <div key={img} className="aspect-[4/3] relative rounded-xl overflow-hidden">
                <Image src={`/images/portfolio/printing/${img}`} alt="Printing work" fill className="object-cover" sizes="25vw" />
              </div>
            ))}
          </div>
          <div className="text-center mt-4">
            <Link href="/portfolio/printing" className="text-sm text-blue-400 hover:text-white transition-colors">
              View Full Printing Portfolio →
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4">
          <SectionReveal>
            <SectionHeading badge="Printing Services" title="Professional Printing & Branding"
              description="High-quality printing and branding solutions for businesses of all sizes." />
          </SectionReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {printingServices.map((service, index) => (
              <SectionReveal key={service.slug} delay={index * 0.05}>
                <motion.div whileHover={{ y: -4 }}
                  className="group bg-gray-50 dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-all h-full"
                >
                  {serviceImages[service.slug] ? (
                    <div className="aspect-[16/9] relative overflow-hidden">
                      <Image src={serviceImages[service.slug]} alt={service.title} fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="33vw" />
                    </div>
                  ) : (
                    <div className="aspect-[16/9] bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/30 flex items-center justify-center">
                      <Printer className="w-10 h-10 text-blue-400/50" />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">{service.description}</p>
                    <Link href="/quotation" className="flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 group-hover:gap-2 transition-all">
                      Get Quote <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              </SectionReveal>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/quotation">
              <Button variant="premium" size="lg">Request a Print Quote <ArrowRight className="w-4 h-4" /></Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
