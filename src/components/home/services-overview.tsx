"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Camera, Video, Globe, Printer, ArrowRight } from "lucide-react";
import { SectionReveal } from "@/components/shared/section-reveal";
import { SectionHeading } from "@/components/shared/section-heading";

const services = [
  {
    icon: Printer,
    title: "Printing & Branding",
    description: "Large format printing, business cards, banners, signage, and complete corporate branding solutions.",
    href: "/services/printing",
    color: "blue",
    gradient: "from-blue-500 to-blue-700",
    bgLight: "bg-blue-50 dark:bg-blue-950/50",
  },
  {
    icon: Camera,
    title: "Photography",
    description: "Professional photography for weddings, portraits, products, events, fashion, and corporate needs.",
    href: "/services/photography",
    color: "yellow",
    gradient: "from-yellow-500 to-yellow-600",
    bgLight: "bg-yellow-50 dark:bg-yellow-950/50",
  },
  {
    icon: Video,
    title: "Videography",
    description: "Cinematic videography, commercial production, drone footage, music videos, and event coverage.",
    href: "/services/videography",
    color: "purple",
    gradient: "from-purple-500 to-purple-700",
    bgLight: "bg-purple-50 dark:bg-purple-950/50",
  },
  {
    icon: Globe,
    title: "Web & Digital",
    description: "Custom website design, e-commerce development, SEO optimization, and digital marketing strategies.",
    href: "/services/web-design",
    color: "green",
    gradient: "from-green-500 to-green-700",
    bgLight: "bg-green-50 dark:bg-green-950/50",
  },
];

export function ServicesOverview() {
  return (
    <section className="py-20 lg:py-32 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4">
        <SectionReveal>
          <SectionHeading
            badge="Our Services"
            title="What We Offer"
            description="From concept to completion, we deliver premium creative solutions that elevate your brand and drive results."
          />
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <SectionReveal key={service.title} delay={index * 0.1}>
              <Link href={service.href}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="group relative bg-white dark:bg-gray-900 rounded-2xl p-6 lg:p-8 border border-gray-100 dark:border-gray-800 hover:border-transparent hover:shadow-2xl transition-all duration-500 h-full"
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-5 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 group-hover:gap-2 transition-all">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </div>
                </motion.div>
              </Link>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
