"use client";

import Link from "next/link";
import { SectionReveal } from "@/components/shared/section-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import { siteConfig } from "@/constants/site";

export function ContactPreview() {
  return (
    <section className="py-20 lg:py-32 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          <SectionReveal direction="left">
            <SectionHeading
              badge="Contact Us"
              title="Let's Start Your Project"
              align="left"
              className="mb-0"
            />
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Ready to transform your brand? Get in touch with us today and let&apos;s discuss how we can help bring your vision to life.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Our Studio</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{siteConfig.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-yellow-100 dark:bg-yellow-900/50 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Call Us</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{siteConfig.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/50 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Email Us</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{siteConfig.email}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex gap-4">
              <Link href="/contact">
                <Button variant="premium">
                  Contact Us <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/booking">
                <Button variant="outline">Book a Session</Button>
              </Link>
            </div>
          </SectionReveal>

          <SectionReveal direction="right">
            <div className="rounded-2xl overflow-hidden h-[400px] shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.0!2d-1.6759257!3d6.2267!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdc65e8d5a05211:0x6d62f28064f76aa6!2sREALITY+MEDIA+Digital+Prints+%26+Advertisements!5e0!3m2!1sen!2sgh!4v1"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Reality Media Location"
              />
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
