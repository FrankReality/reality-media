"use client";

import { motion } from "framer-motion";
import { Lightbulb, Palette, Code2, Rocket } from "lucide-react";
import { SectionReveal } from "@/components/shared/section-reveal";
import { SectionHeading } from "@/components/shared/section-heading";

const steps = [
  {
    icon: Lightbulb,
    step: "01",
    title: "Discovery",
    description: "We listen to your vision, understand your goals, and analyze your brand needs.",
  },
  {
    icon: Palette,
    step: "02",
    title: "Design",
    description: "Our creative team crafts stunning concepts and designs tailored to your brand.",
  },
  {
    icon: Code2,
    step: "03",
    title: "Develop",
    description: "We bring designs to life with precision, quality materials, and expert craftsmanship.",
  },
  {
    icon: Rocket,
    step: "04",
    title: "Deliver",
    description: "Final products are quality-checked and delivered with ongoing support.",
  },
];

export function WorkflowSection() {
  return (
    <section className="py-20 lg:py-32 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4">
        <SectionReveal>
          <SectionHeading
            badge="Our Process"
            title="How We Work"
            description="A streamlined creative process designed to deliver exceptional results every time."
          />
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-blue-200 via-blue-400 to-blue-200 dark:from-blue-800 dark:via-blue-600 dark:to-blue-800" />

          {steps.map((step, index) => (
            <SectionReveal key={step.step} delay={index * 0.15}>
              <div className="relative text-center">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="relative z-10 w-16 h-16 mx-auto mb-6 rounded-2xl bg-white dark:bg-gray-800 shadow-lg flex items-center justify-center border border-gray-100 dark:border-gray-700"
                >
                  <step.icon className="w-7 h-7 text-blue-600 dark:text-blue-400" />
                </motion.div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-3 text-xs font-bold text-blue-400 dark:text-blue-500 bg-gray-50 dark:bg-gray-900 px-2">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
