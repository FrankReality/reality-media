"use client";

import { motion } from "framer-motion";
import {
  Target,
  Eye,
  Heart,
  Users,
  Award,
  Camera,
  Video,
  Globe,
  Printer,
  Lightbulb,
  Palette,
  Code2,
  Rocket,
  ChevronRight,
  Quote,
} from "lucide-react";
import Link from "next/link";
import { SectionReveal } from "@/components/shared/section-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { AnimatedCounters } from "@/components/shared/animated-counters";
import { Button } from "@/components/ui/button";
import { counterStats, siteConfig, teamMembers } from "@/constants/site";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const coreValues = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We push creative boundaries and embrace cutting-edge technology to deliver solutions that set you apart from the competition.",
  },
  {
    icon: Award,
    title: "Excellence",
    description:
      "Every pixel, every print, every frame is crafted with meticulous attention to detail and an unwavering commitment to quality.",
  },
  {
    icon: Heart,
    title: "Integrity",
    description:
      "We build lasting relationships through transparency, honesty, and a genuine dedication to our clients' success.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "Great work happens when great minds come together. We partner closely with our clients to bring their boldest visions to life.",
  },
  {
    icon: Rocket,
    title: "Growth",
    description:
      "We are passionate about helping brands grow. Your success is our success, and we invest in making it happen.",
  },
  {
    icon: Globe,
    title: "Impact",
    description:
      "We create work that resonates, connects, and drives real results — locally, nationally, and globally.",
  },
];

const creativeProcess = [
  {
    step: "01",
    icon: Lightbulb,
    title: "Discovery",
    description:
      "We dive deep into understanding your brand, goals, audience, and vision. Every great project starts with listening.",
  },
  {
    step: "02",
    icon: Palette,
    title: "Design",
    description:
      "Our creative team crafts stunning concepts and mockups that align with your brand identity and campaign objectives.",
  },
  {
    step: "03",
    icon: Code2,
    title: "Develop",
    description:
      "We bring designs to life using state-of-the-art equipment, professional tools, and industry-leading techniques.",
  },
  {
    step: "04",
    icon: Rocket,
    title: "Deliver",
    description:
      "Final products undergo rigorous quality checks before being delivered on time, every time — ready to make an impact.",
  },
];

const teamColorClasses = [
  "from-blue-500 to-blue-700",
  "from-yellow-500 to-yellow-700",
  "from-blue-600 to-blue-800",
  "from-yellow-400 to-yellow-600",
  "from-blue-400 to-blue-600",
  "from-yellow-600 to-yellow-800",
];

const studioStats = [
  { icon: Camera, label: "Photography Studio", description: "State-of-the-art lighting and backdrops" },
  { icon: Video, label: "Video Production Suite", description: "4K cameras, green screen & editing bays" },
  { icon: Printer, label: "Print Production Floor", description: "Large-format printers and finishing equipment" },
  { icon: Globe, label: "Creative Workspace", description: "Collaborative design and strategy rooms" },
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function AboutPage() {
  return (
    <main className="overflow-hidden">
      {/* ======== HERO ======== */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 text-white pt-32 pb-20 lg:pt-40 lg:pb-28">
        {/* Decorative blurs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          {/* Breadcrumb */}
          <nav
            className="flex items-center justify-center gap-2 text-sm text-blue-200 mb-6"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-yellow-400 font-medium">About Us</span>
          </nav>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
          >
            About{" "}
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent">
              Us
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="max-w-2xl mx-auto text-blue-100 text-base lg:text-lg leading-relaxed"
          >
            Discover the story, passion, and creativity behind{" "}
            {siteConfig.fullName} — your trusted partner for premium creative
            media solutions.
          </motion.p>
        </div>
      </section>

      {/* ======== COMPANY STORY ======== */}
      <section className="py-16 lg:py-24 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Visual */}
            <SectionReveal direction="left">
              <div className="relative">
                <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50 dark:from-blue-900/40 dark:to-blue-800/20 flex items-center justify-center overflow-hidden">
                  <div className="text-center px-8">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center mx-auto mb-4">
                      <Camera className="w-10 h-10 text-white" />
                    </div>
                    <p className="text-blue-700 dark:text-blue-300 font-medium text-lg">
                      Our Studio
                    </p>
                  </div>
                </div>
                {/* Floating accent card */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="absolute -bottom-6 -right-6 bg-gradient-to-br from-yellow-400 to-yellow-500 text-gray-900 rounded-xl p-5 shadow-xl"
                >
                  <p className="text-3xl font-bold">10+</p>
                  <p className="text-sm font-medium">Years of Excellence</p>
                </motion.div>
              </div>
            </SectionReveal>

            {/* Content */}
            <SectionReveal direction="right">
              <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-sm font-medium mb-4">
                Our Story
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Crafting Visual Stories{" "}
                <span className="text-blue-600 dark:text-blue-400">
                  Since Day One
                </span>
              </h2>
              <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
                <p>
                  {siteConfig.fullName} was founded with a
                  bold vision: to redefine how brands communicate visually. What
                  started as a small creative studio has grown into a
                  full-service media agency trusted by hundreds of clients across
                  Ghana and beyond.
                </p>
                <p>
                  We combine artistic passion with technical expertise to deliver
                  premium solutions in digital printing, photography,
                  videography, branding, web design, and advertising. Every
                  project we undertake reflects our commitment to quality,
                  innovation, and storytelling that resonates.
                </p>
                <p>
                  From eye-catching billboards and vibrant event branding to
                  cinematic wedding films and conversion-driven websites, we
                  bring ideas to life with precision and creativity. Our team of
                  skilled professionals works collaboratively to ensure that
                  every detail exceeds expectations.
                </p>
              </div>

              <div className="flex flex-wrap gap-6 mt-8 pt-6 border-t border-gray-200 dark:border-gray-800">
                {[
                  { icon: Printer, label: "Digital Printing" },
                  { icon: Camera, label: "Photography" },
                  { icon: Video, label: "Videography" },
                  { icon: Globe, label: "Web Design" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
                  >
                    <item.icon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    {item.label}
                  </div>
                ))}
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* ======== MISSION / VISION / VALUES ======== */}
      <section className="py-16 lg:py-24 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            badge="Who We Are"
            title="Mission, Vision & Core Values"
            description="The principles that guide everything we do and every solution we create."
          />

          {/* Mission & Vision cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <SectionReveal delay={0}>
              <div className="h-full bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-shadow duration-300">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center mb-6">
                  <Target className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  Our Mission
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  To empower businesses and individuals with premium creative
                  media solutions that amplify their brand presence, engage their
                  audiences, and drive measurable results. We are committed to
                  delivering excellence in every print, pixel, and frame.
                </p>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.1}>
              <div className="h-full bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-shadow duration-300">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center mb-6">
                  <Eye className="w-7 h-7 text-gray-900" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  Our Vision
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  To be the leading creative media agency in Africa, recognized
                  for innovation, quality, and the transformative power of visual
                  storytelling. We envision a world where every brand — big or
                  small — has access to world-class creative solutions.
                </p>
              </div>
            </SectionReveal>
          </div>

          {/* Core values grid */}
          <SectionReveal delay={0.2}>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
              Our Core Values
            </h3>
          </SectionReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((value, index) => (
              <SectionReveal key={value.title} delay={0.05 * index}>
                <div className="group h-full bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md border border-gray-100 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-lg transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center mb-4 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/50 transition-colors">
                    <value.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {value.title}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ======== CREATIVE PROCESS ======== */}
      <section className="py-16 lg:py-24 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            badge="How We Work"
            title="Our Creative Process"
            description="A proven four-step framework that transforms your ideas into impactful results."
          />

          <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Connecting line (desktop) */}
            <div className="hidden lg:block absolute top-14 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-blue-200 via-yellow-300 to-blue-200 dark:from-blue-800 dark:via-yellow-700 dark:to-blue-800" />

            {creativeProcess.map((item, index) => (
              <SectionReveal key={item.step} delay={0.1 * index}>
                <div className="relative text-center">
                  {/* Step circle */}
                  <div className="relative z-10 w-28 h-28 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-lg">
                    <item.icon className="w-10 h-10 text-white" />
                    <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-yellow-400 text-gray-900 text-xs font-bold flex items-center justify-center shadow-md">
                      {item.step}
                    </span>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {item.title}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed max-w-xs mx-auto">
                    {item.description}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ======== TEAM SHOWCASE ======== */}
      <section className="py-16 lg:py-24 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            badge="Our Team"
            title="Meet the Creatives"
            description="A passionate team of designers, photographers, developers, and strategists dedicated to bringing your vision to life."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => {
              const initials = member.name
                .split(" ")
                .map((w) => w[0])
                .join("")
                .toUpperCase()
                .slice(0, 2);
              const gradient = teamColorClasses[index % teamColorClasses.length];

              return (
                <SectionReveal key={member.name} delay={0.05 * index}>
                  <div className="group bg-white dark:bg-gray-800 rounded-2xl p-6 text-center shadow-md border border-gray-100 dark:border-gray-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    {/* Avatar */}
                    <div
                      className={`w-24 h-24 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center mx-auto mb-5 shadow-lg`}
                    >
                      <span className="text-2xl font-bold text-white">
                        {initials}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                      {member.name}
                    </h4>
                    <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                      {member.role}
                    </p>
                  </div>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======== STUDIO SHOWCASE ======== */}
      <section className="py-16 lg:py-24 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            badge="Our Space"
            title="The Studio"
            description="A creative hub equipped with world-class tools and technology to bring every project to life."
          />

          {/* Main studio visual */}
          <SectionReveal className="mb-12">
            <div className="aspect-video rounded-2xl bg-gradient-to-br from-blue-100 via-blue-50 to-yellow-50 dark:from-blue-900/40 dark:via-blue-800/20 dark:to-yellow-900/10 flex items-center justify-center overflow-hidden">
              <div className="text-center px-8">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Award className="w-12 h-12 text-white" />
                </div>
                <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">
                  Reality Media Studio
                </p>
                <p className="text-blue-500 dark:text-blue-400 mt-1">
                  Where creativity meets precision
                </p>
              </div>
            </div>
          </SectionReveal>

          {/* Studio features */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {studioStats.map((item, index) => (
              <SectionReveal key={item.label} delay={0.08 * index}>
                <div className="text-center p-6 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:border-blue-200 dark:hover:border-blue-700 transition-colors duration-300">
                  <div className="w-14 h-14 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-7 h-7 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                    {item.label}
                  </h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {item.description}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ======== ACHIEVEMENTS / COUNTERS ======== */}
      <AnimatedCounters items={counterStats} />

      {/* ======== TESTIMONIAL ======== */}
      <section className="py-16 lg:py-24 bg-white dark:bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <SectionReveal>
            <div className="relative bg-gradient-to-br from-blue-50 to-yellow-50 dark:from-gray-800 dark:to-gray-800 rounded-3xl p-8 lg:p-12">
              <Quote className="w-12 h-12 text-blue-200 dark:text-blue-700 mx-auto mb-6" />
              <blockquote className="text-xl lg:text-2xl font-medium text-gray-800 dark:text-gray-200 leading-relaxed mb-6">
                &ldquo;Reality Media transformed our brand identity from the ground up.
                Their creativity, professionalism, and attention to detail are
                second to none. They didn&apos;t just deliver a service — they
                delivered an experience.&rdquo;
              </blockquote>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">
                  Satisfied Client
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Corporate Branding Project
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ======== CTA ======== */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 relative overflow-hidden">
        {/* Decorative blurs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-400/5 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <SectionReveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-yellow-400/20 text-yellow-300 text-sm font-medium mb-6">
              Ready to Get Started?
            </span>
            <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
              Let&apos;s Create Something{" "}
              <span className="bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent">
                Extraordinary
              </span>
            </h2>
            <p className="text-blue-100 text-base lg:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              Whether you need stunning prints, captivating visuals, or a
              complete brand transformation — we&apos;re here to make it happen.
              Book a session or request a free quote today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="gold" size="xl" asChild>
                <Link href="/contact">Book a Session</Link>
              </Button>
              <Button
                variant="outline"
                size="xl"
                className="border-white/30 text-white hover:bg-white/10"
                asChild
              >
                <Link href="/contact">Get a Free Quote</Link>
              </Button>
            </div>
          </SectionReveal>
        </div>
      </section>
    </main>
  );
}
