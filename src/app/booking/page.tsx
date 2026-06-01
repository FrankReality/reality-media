"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Camera, Video, Globe, Palette, Upload, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SectionReveal } from "@/components/shared/section-reveal";
import Link from "next/link";

const serviceOptions = [
  { value: "wedding-photography", label: "Wedding Photography", icon: Camera },
  { value: "portrait-photography", label: "Portrait Photography", icon: Camera },
  { value: "product-photography", label: "Product Photography", icon: Camera },
  { value: "event-photography", label: "Event Photography", icon: Camera },
  { value: "wedding-videography", label: "Wedding Videography", icon: Video },
  { value: "commercial-video", label: "Commercial Video", icon: Video },
  { value: "event-coverage", label: "Event Coverage", icon: Video },
  { value: "website-design", label: "Website Design", icon: Globe },
  { value: "ecommerce", label: "E-commerce Development", icon: Globe },
  { value: "branding", label: "Branding & Design", icon: Palette },
  { value: "consultation", label: "General Consultation", icon: Clock },
];

export default function BookingPage() {
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", service: "", date: "", time: "", details: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSubmitted(true);
    setIsSubmitting(false);
  };

  const update = (field: string, value: string) => setFormData((p) => ({ ...p, [field]: value }));

  return (
    <>
      <section className="relative bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 right-20 w-72 h-72 bg-yellow-400 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center mb-6">
              <Calendar className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">Book a Session</h1>
            <p className="text-blue-200/70 max-w-2xl mx-auto text-lg">
              Schedule a photography session, videography shoot, or consultation with our team.
            </p>
            <div className="flex items-center justify-center gap-2 mt-6 text-sm text-blue-300">
              <Link href="/" className="hover:text-white">Home</Link><span>/</span>
              <span className="text-white">Booking</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-white dark:bg-gray-950">
        <div className="max-w-4xl mx-auto px-4">
          {submitted ? (
            <SectionReveal>
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-16">
                <div className="w-24 h-24 mx-auto rounded-full bg-green-100 dark:bg-green-900/50 flex items-center justify-center mb-6">
                  <CheckCircle className="w-12 h-12 text-green-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">Booking Submitted!</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
                  Thank you for your booking request. We&apos;ll review your submission and get back to you within 24 hours to confirm your session.
                </p>
                <div className="flex items-center justify-center gap-4">
                  <Button onClick={() => setSubmitted(false)} variant="outline">Book Another Session</Button>
                  <Link href="/"><Button variant="premium">Back to Home</Button></Link>
                </div>
              </motion.div>
            </SectionReveal>
          ) : (
            <SectionReveal>
              <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 lg:p-10">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Booking Form</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-8">Fill in the details below to schedule your session.</p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Full Name *</label>
                      <Input value={formData.name} onChange={(e) => update("name", e.target.value)} placeholder="Your full name" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Email *</label>
                      <Input type="email" value={formData.email} onChange={(e) => update("email", e.target.value)} placeholder="your@email.com" required />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Phone Number *</label>
                      <Input value={formData.phone} onChange={(e) => update("phone", e.target.value)} placeholder="Your phone number" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Service *</label>
                      <select
                        value={formData.service}
                        onChange={(e) => update("service", e.target.value)}
                        className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        required
                      >
                        <option value="">Select a service</option>
                        {serviceOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Preferred Date *</label>
                      <Input type="date" value={formData.date} onChange={(e) => update("date", e.target.value)} required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Preferred Time</label>
                      <Input type="time" value={formData.time} onChange={(e) => update("time", e.target.value)} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Project Details</label>
                    <Textarea value={formData.details} onChange={(e) => update("details", e.target.value)} placeholder="Tell us more about what you need..." rows={5} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Upload Files (Optional)</label>
                    <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl p-8 text-center hover:border-blue-400 transition-colors cursor-pointer">
                      <Upload className="w-8 h-8 text-gray-400 mx-auto mb-3" />
                      <p className="text-sm text-gray-600 dark:text-gray-400">Drag and drop files here or click to browse</p>
                      <p className="text-xs text-gray-400 mt-1">PNG, JPG, PDF up to 10MB</p>
                    </div>
                  </div>
                  <Button type="submit" variant="premium" size="lg" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? "Submitting..." : "Submit Booking"} <Calendar className="w-4 h-4" />
                  </Button>
                </form>
              </div>
            </SectionReveal>
          )}
        </div>
      </section>
    </>
  );
}
