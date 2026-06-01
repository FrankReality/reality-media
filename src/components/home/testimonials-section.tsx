"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { SectionReveal } from "@/components/shared/section-reveal";
import { SectionHeading } from "@/components/shared/section-heading";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO",
    company: "TechVision Ltd",
    content: "Reality Media transformed our brand completely. Their printing quality is exceptional and the photography team captured our products beautifully.",
    rating: 5,
    avatar: "SJ",
  },
  {
    name: "David Okonkwo",
    role: "Marketing Director",
    company: "AfriGrowth Inc",
    content: "The website they designed for us increased our online presence by 300%. Their creative team is truly world-class and professional.",
    rating: 5,
    avatar: "DO",
  },
  {
    name: "Fatima Ibrahim",
    role: "Event Planner",
    company: "Dream Events",
    content: "From event branding to photography and videography, Reality Media delivered beyond our expectations. Highly recommended!",
    rating: 5,
    avatar: "FI",
  },
  {
    name: "Michael Chen",
    role: "Founder",
    company: "ShopEasy NG",
    content: "Our e-commerce website built by Reality Media is fast, beautiful, and converts well. The team is responsive and creative.",
    rating: 5,
    avatar: "MC",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-32 bg-white dark:bg-gray-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <SectionReveal>
          <SectionHeading
            badge="Testimonials"
            title="What Our Clients Say"
            description="Don't just take our word for it — hear from some of our satisfied clients."
          />
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <SectionReveal key={testimonial.name} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 h-full flex flex-col"
              >
                <Quote className="w-8 h-8 text-blue-200 dark:text-blue-800 mb-4" />
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6 flex-1">
                  &ldquo;{testimonial.content}&rdquo;
                </p>
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
                    <span className="text-white text-sm font-bold">{testimonial.avatar}</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
