"use client";

import { SectionReveal } from "@/components/shared/section-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { siteConfig } from "@/constants/site";
import { CheckCircle } from "lucide-react";

export function CompanyIntro() {
  return (
    <section className="py-20 lg:py-32 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <SectionReveal direction="left">
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-800 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center mb-3">
                      <img src="/images/logo.png" alt="Reality Media" className="w-10 h-10 object-contain" />
                    </div>
                    <p className="text-blue-700 dark:text-blue-300 font-semibold">{siteConfig.name}</p>
                  </div>
                </div>
              </div>
              {/* Decorative Element */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-yellow-400/20 rounded-2xl -z-10" />
              <div className="absolute -top-4 -left-4 w-32 h-32 bg-blue-400/20 rounded-2xl -z-10" />
            </div>
          </SectionReveal>

          {/* Content Side */}
          <SectionReveal direction="right">
            <div>
              <SectionHeading
                badge="About Us"
                title="Ghana's Premier Creative Agency"
                align="left"
                className="mb-0"
              />
              <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                {siteConfig.fullName} is a premium modern creative media agency
                specializing in digital printing, advertising, photography, videography, branding,
                media production, web design, and digital business solutions.
              </p>
              <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                With over a decade of experience, we&apos;ve helped hundreds of businesses transform
                their brand presence through our comprehensive suite of creative services. Our team of
                skilled professionals combines artistic vision with technical excellence to deliver
                outstanding results.
              </p>

              <div className="space-y-4">
                {[
                  "Premium quality printing and branding",
                  "Professional photography and videography",
                  "Custom web design and development",
                  "Strategic digital marketing solutions",
                  "Dedicated customer support",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
