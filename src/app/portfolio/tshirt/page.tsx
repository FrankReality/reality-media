"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Shirt, Palette } from "lucide-react";
import { SectionReveal } from "@/components/shared/section-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const tshirts = [
  { file: "0444159b-f3ea-4b0d-99b5-da3d0ec4d1e0.jfif", title: "Custom T-Shirt Design 1" },
  { file: "2997022c-18b4-4a4b-b5b9-16cd995ff92a.jfif", title: "Custom T-Shirt Design 2" },
  { file: "3ef1ffab-425b-4f51-bb08-34b2b92a2c2e.jfif", title: "Custom T-Shirt Design 3" },
  { file: "42fa3dba-66f6-4696-bb2f-d6f69eafefeb.jfif", title: "Custom T-Shirt Design 4" },
  { file: "4da3fd1f-7ff8-4dfe-8c9d-9069681d6cc8.jfif", title: "Custom T-Shirt Design 5" },
  { file: "661efe2c-e6e8-49b4-8301-408d89b5f00b.jfif", title: "Custom T-Shirt Design 6" },
  { file: "879ed97a-e00c-4d70-93f8-49e335bc7867.jfif", title: "Custom T-Shirt Design 7" },
  { file: "9f5478d2-d9e8-48cd-9243-f5ee81baf72b.jfif", title: "Custom T-Shirt Design 8" },
  { file: "b112957d-1484-4e69-b3ff-4b2d933d7ab9.jfif", title: "Custom T-Shirt Design 9" },
  { file: "b4e462a0-659b-4708-8d1d-ec488e3cd24d.jfif", title: "Custom T-Shirt Design 10" },
  { file: "ba943da4-5f91-481b-8e80-d2b36b54454d.jfif", title: "Custom T-Shirt Design 11" },
  { file: "f7feae97-4359-4860-bbab-91a795aa26a1.jfif", title: "Custom T-Shirt Design 12" },
];

export default function TShirtPortfolioPage() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const prev = () => setLightbox((i) => (i! > 0 ? i! - 1 : tshirts.length - 1));
  const next = () => setLightbox((i) => (i! < tshirts.length - 1 ? i! + 1 : 0));

  return (
    <>
      <section className="relative bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 py-20 lg:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center mb-6">
              <Shirt className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">T-Shirt Printing Portfolio</h1>
            <p className="text-blue-200/70 max-w-2xl mx-auto text-lg">
              Custom designed t-shirts, jerseys, uniforms and branded apparel.
            </p>
            <div className="flex items-center justify-center gap-2 mt-6 text-sm text-blue-300">
              <Link href="/" className="hover:text-white">Home</Link><span>/</span>
              <Link href="/portfolio" className="hover:text-white">Portfolio</Link><span>/</span>
              <span className="text-white">T-Shirt Printing</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4">
          <SectionReveal>
            <SectionHeading badge="Our Work" title="Custom T-Shirt Designs" description="From corporate branding to personal gifts — we print it all on premium quality apparel." />
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {tshirts.map((item, index) => (
              <SectionReveal key={item.file} delay={index * 0.05}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="group relative rounded-xl overflow-hidden cursor-pointer bg-gray-100 dark:bg-gray-800 shadow-sm hover:shadow-xl transition-all"
                  onClick={() => setLightbox(index)}
                >
                  <div className="aspect-[3/4] relative overflow-hidden">
                    <Image src={`/images/portfolio/tshirt/${item.file}`} alt={item.title}
                      fill className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <Palette className="w-10 h-10 text-white" />
                    </div>
                  </div>
                  <div className="p-3 text-center">
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{item.title}</p>
                  </div>
                </motion.div>
              </SectionReveal>
            ))}
          </div>

          <div className="text-center mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/services/printing"><Button variant="outline">View All Printing Services</Button></Link>
            <Link href="/quotation"><Button variant="premium">Order Custom T-Shirts</Button></Link>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {lightbox !== null && (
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
              <Image src={`/images/portfolio/tshirt/${tshirts[lightbox].file}`} alt={tshirts[lightbox].title}
                width={800} height={1000} className="max-h-[80vh] w-auto mx-auto object-contain rounded-xl"
              />
              <div className="text-center mt-3">
                <p className="text-white font-medium">{tshirts[lightbox].title}</p>
                <p className="text-gray-400 text-sm">{lightbox + 1} / {tshirts.length}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}