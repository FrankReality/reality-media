"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Camera, Video, Globe, Printer, CheckCircle, Palette } from "lucide-react";
import { SectionReveal } from "@/components/shared/section-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { services } from "@/constants/site";

const serviceCategories = [
  {
    icon: Printer,
    title: "Printing & Branding",
    slug: "printing",
    description: "Complete printing and branding solutions from business cards to vehicle wraps and outdoor advertising.",
    gradient: "from-blue-600 to-blue-800",
    count: services.printing.length,
    items: services.printing.map((s) => s.title),
  },
  {
    icon: Camera,
    title: "Photography",
    slug: "photography",
    description: "Professional photography services for weddings, portraits, products, events, and corporate needs.",
    gradient: "from-amber-500 to-orange-600",
    count: services.photography.length,
    items: services.photography.map((s) => s.title),
  },
  {
    icon: Video,
    title: "Videography",
    slug: "videography",
    description: "Cinematic videography, commercial production, drone footage, music videos, and event coverage.",
    gradient: "from-purple-500 to-indigo-600",
    count: services.videography.length,
    items: services.videography.map((s) => s.title),
  },
  {
    icon: Globe,
    title: "Web & Digital",
    slug: "web-design",
    description: "Custom web design, e-commerce, SEO, digital marketing, and complete digital business solutions.",
    gradient: "from-emerald-500 to-teal-600",
    count: services.webDesign.length,
    items: services.webDesign.map((s) => s.title),
  },
  {
    icon: Palette,
    title: "Graphic Design",
    slug: "graphic-design",
    description: "Creative flyers, banners, logos, invitations, branding, and social media graphics.",
    gradient: "from-pink-500 to-rose-600",
    count: services.graphicDesign.length,
    items: services.graphicDesign.map((s) => s.title),
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-blue-400 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-blue-300 text-sm font-medium">What We Do</span>
            <h1 className="text-4xl lg:text-6xl font-bold text-white mt-3 mb-4">Our Services</h1>
            <p className="text-blue-200/70 max-w-2xl mx-auto text-lg">
              From creative design to production, we offer comprehensive media solutions to elevate your brand.
            </p>
            <div className="flex items-center justify-center gap-2 mt-6 text-sm text-blue-300">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <span className="text-white">Services</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-20 lg:py-32 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4">
          <SectionReveal>
            <SectionHeading
              badge="What We Offer"
              title="Comprehensive Creative Solutions"
              description="We provide end-to-end creative services to help your business stand out and succeed."
            />
          </SectionReveal>

          <div className="space-y-8">
            {serviceCategories.map((category, index) => (
              <SectionReveal key={category.slug} delay={index * 0.1}>
                <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 lg:p-10">
                  <div className="grid lg:grid-cols-2 gap-8 items-start">
                    <div>
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.gradient} flex items-center justify-center mb-6`}>
                        <category.icon className="w-8 h-8 text-white" />
                      </div>
                      <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-3">
                        {category.title}
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                        {category.description}
                      </p>
                      <Link href={`/services/${category.slug}`}>
                        <Button variant="premium">
                          View All {category.title} Services <ArrowRight className="w-4 h-4" />
                        </Button>
                      </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {category.items.slice(0, 8).map((item) => (
                        <div key={item} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          {item}
                        </div>
                      ))}
                      {category.items.length > 8 && (
                        <Link
                          href={`/services/${category.slug}`}
                          className="text-sm text-blue-600 dark:text-blue-400 hover:underline col-span-2"
                        >
                          +{category.items.length - 8} more services...
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-700 via-blue-600 to-blue-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Need a Custom Service Package?</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            We tailor our services to meet your specific needs. Get in touch for a personalized quote.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/quotation">
              <Button variant="gold" size="lg">Get a Quotation</Button>
            </Link>
            <Link href="/booking">
              <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10">
                Book a Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
