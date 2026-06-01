"use client";

import { HeroSection } from "@/components/home/hero-section";
import { CompanyIntro } from "@/components/home/company-intro";
import { ServicesOverview } from "@/components/home/services-overview";
import { PortfolioShowcase } from "@/components/home/portfolio-showcase";
import { AnimatedCounters } from "@/components/shared/animated-counters";
import { WorkflowSection } from "@/components/home/workflow-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { BlogPreview } from "@/components/home/blog-preview";
import { ContactPreview } from "@/components/home/contact-preview";
import { counterStats } from "@/constants/site";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CompanyIntro />
      <ServicesOverview />
      <AnimatedCounters items={counterStats} />
      <PortfolioShowcase />
      <WorkflowSection />
      <TestimonialsSection />
      <BlogPreview />
      <ContactPreview />
    </>
  );
}
