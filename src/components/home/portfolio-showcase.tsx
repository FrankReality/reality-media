"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionReveal } from "@/components/shared/section-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import Image from "next/image";

const showcaseItems = [
  {
    title: "Photography",
    subtitle: "Capturing Perfect Moments",
    image: "/images/portfolio/photography/prewedding/0.jpg",
    href: "/portfolio/photography",
    span: "lg:col-span-2 lg:row-span-2",
    aspect: "aspect-square lg:aspect-auto lg:min-h-[500px]",
  },
  {
    title: "Videography",
    subtitle: "Cinematic Productions",
    image: "/images/portfolio/photography/shoot/0.jpg",
    href: "/portfolio/videography",
    span: "",
    aspect: "aspect-[4/3] min-h-[200px]",
  },
  {
    title: "Web Design",
    subtitle: "Digital Experiences",
    image: "/images/portfolio/web-design/goldline-logisticswebsite-mockup-2-devices.png",
    href: "/portfolio/web-design",
    span: "",
    aspect: "aspect-[4/3] min-h-[200px]",
  },
  {
    title: "Graphic Design",
    subtitle: "Creative Visuals",
    image: "/images/portfolio/graphic-design/apostle-ishak-church-flyer4.jpg",
    href: "/portfolio/graphic-design",
    span: "",
    aspect: "aspect-[4/3] min-h-[200px]",
  },
  {
    title: "Printing & Branding",
    subtitle: "Premium Quality Prints",
    image: "/images/portfolio/printing/banner.jpg",
    href: "/portfolio/printing",
    span: "",
    aspect: "aspect-[4/3] min-h-[200px]",
  },
  {
    title: "T-Shirt Printing",
    subtitle: "Custom Apparel & Branding",
    image: "/images/portfolio/tshirt/4da3fd1f-7ff8-4dfe-8c9d-9069681d6cc8.jfif",
    href: "/portfolio/tshirt",
    span: "lg:col-span-2",
    aspect: "aspect-[21/9] min-h-[200px]",
  },
];

export function PortfolioShowcase() {
  return (
    <section className="py-20 lg:py-32 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4">
        <SectionReveal>
          <SectionHeading
            badge="Portfolio"
            title="Our Creative Work"
            description="Explore our portfolio of photography, videography, graphic design, web design, and print projects."
          />
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 auto-rows-auto">
          {showcaseItems.map((item, index) => (
            <SectionReveal key={item.title} delay={index * 0.1} className={item.span}>
              <Link href={item.href}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className={`relative rounded-2xl overflow-hidden group cursor-pointer ${item.aspect}`}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-white/70 text-sm mb-1">{item.subtitle}</p>
                    <h3 className="text-white text-xl lg:text-2xl font-bold mb-2">{item.title}</h3>
                    <div className="flex items-center gap-1 text-sm text-white/80 group-hover:gap-2 transition-all">
                      View Projects <ArrowRight className="w-4 h-4" />
                    </div>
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
