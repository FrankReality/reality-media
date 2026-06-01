"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Upload, CheckCircle, Camera, Video, Globe, Printer, Palette, Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SectionReveal } from "@/components/shared/section-reveal";
import Link from "next/link";

const serviceCategories = [
  { id: "printing", label: "Printing & Branding", icon: Printer },
  { id: "photography", label: "Photography", icon: Camera },
  { id: "videography", label: "Videography", icon: Video },
  { id: "web-design", label: "Web Design", icon: Globe },
  { id: "branding", label: "Corporate Branding", icon: Palette },
  { id: "advertising", label: "Advertising", icon: Megaphone },
];

const budgetRanges = [
  "Under ₦50,000",
  "₦50,000 - ₦100,000",
  "₦100,000 - ₦250,000",
  "₦250,000 - ₦500,000",
  "₦500,000 - ₦1,000,000",
  "Above ₦1,000,000",
  "Not Sure Yet",
];

export default function QuotationPage() {
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", company: "", services: [] as string[], budget: "", details: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (id: string) => {
    setFormData((p) => ({
      ...p,
      services: p.services.includes(id) ? p.services.filter((s) => s !== id) : [...p.services, id],
    }));
  };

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
          <div className="absolute bottom-10 left-20 w-72 h-72 bg-yellow-400 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center mb-6">
              <FileText className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">Get a Quotation</h1>
            <p className="text-blue-200/70 max-w-2xl mx-auto text-lg">
              Tell us about your project and we&apos;ll provide a customized quote within 24 hours.
            </p>
            <div className="flex items-center justify-center gap-2 mt-6 text-sm text-blue-300">
              <Link href="/" className="hover:text-white">Home</Link><span>/</span>
              <span className="text-white">Quotation</span>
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
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">Quotation Request Sent!</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
                  Thank you for your interest. Our team will review your requirements and send you a detailed quotation within 24 hours.
                </p>
                <div className="flex items-center justify-center gap-4">
                  <Button onClick={() => setSubmitted(false)} variant="outline">Submit Another Request</Button>
                  <Link href="/"><Button variant="premium">Back to Home</Button></Link>
                </div>
              </motion.div>
            </SectionReveal>
          ) : (
            <SectionReveal>
              <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 lg:p-10">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Request a Quotation</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-8">Select the services you need and provide project details.</p>

                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Contact Info */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Contact Information</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Full Name *</label>
                        <Input value={formData.name} onChange={(e) => update("name", e.target.value)} placeholder="Your full name" required />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Email *</label>
                        <Input type="email" value={formData.email} onChange={(e) => update("email", e.target.value)} placeholder="your@email.com" required />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Phone *</label>
                        <Input value={formData.phone} onChange={(e) => update("phone", e.target.value)} placeholder="Phone number" required />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Company</label>
                        <Input value={formData.company} onChange={(e) => update("company", e.target.value)} placeholder="Company name (optional)" />
                      </div>
                    </div>
                  </div>

                  {/* Services */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Services Needed *</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {serviceCategories.map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => toggleService(cat.id)}
                          className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all text-left ${
                            formData.services.includes(cat.id)
                              ? "border-blue-500 bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300"
                              : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
                          }`}
                        >
                          <cat.icon className="w-5 h-5 flex-shrink-0" />
                          <span className="text-sm font-medium">{cat.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Budget */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Budget Range</h3>
                    <select
                      value={formData.budget}
                      onChange={(e) => update("budget", e.target.value)}
                      className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <option value="">Select budget range</option>
                      {budgetRanges.map((range) => (
                        <option key={range} value={range}>{range}</option>
                      ))}
                    </select>
                  </div>

                  {/* Details */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Project Details *</label>
                    <Textarea
                      value={formData.details}
                      onChange={(e) => update("details", e.target.value)}
                      placeholder="Describe your project requirements, timeline, and any specific needs..."
                      rows={6}
                      required
                    />
                  </div>

                  {/* File Upload */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Upload Files (Optional)</label>
                    <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl p-8 text-center hover:border-blue-400 transition-colors cursor-pointer">
                      <Upload className="w-8 h-8 text-gray-400 mx-auto mb-3" />
                      <p className="text-sm text-gray-600 dark:text-gray-400">Drag and drop files here or click to browse</p>
                      <p className="text-xs text-gray-400 mt-1">PNG, JPG, PDF, DOC up to 10MB each</p>
                    </div>
                  </div>

                  <Button type="submit" variant="gold" size="lg" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? "Sending..." : "Submit Quotation Request"} <FileText className="w-4 h-4" />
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
