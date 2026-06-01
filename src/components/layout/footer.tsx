import Link from "next/link";
import { Phone, Mail, MapPin, Globe, Camera, MessageCircle, Play, Briefcase } from "lucide-react";
import { siteConfig } from "@/constants/site";

const footerLinks = {
  services: [
    { label: "Printing & Branding", href: "/services/printing" },
    { label: "Photography", href: "/services/photography" },
    { label: "Videography", href: "/services/videography" },
    { label: "Web Design", href: "/services/web-design" },
    { label: "Digital Marketing", href: "/services/web-design" },
    { label: "Outdoor Advertising", href: "/services/printing" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Blog", href: "/blog" },
    { label: "Shop", href: "/shop" },
    { label: "Contact", href: "/contact" },
    { label: "Careers", href: "/about" },
  ],
  quickLinks: [
    { label: "Book a Session", href: "/booking" },
    { label: "Get a Quote", href: "/quotation" },
    { label: "Wedding Photography", href: "/services/photography" },
    { label: "Business Cards", href: "/services/printing" },
    { label: "Website Design", href: "/services/web-design" },
    { label: "Video Production", href: "/services/videography" },
  ],
};

const socialLinks = [
  { icon: Globe, href: siteConfig.social.facebook, label: "Facebook" },
  { icon: Camera, href: siteConfig.social.instagram, label: "Instagram" },
  { icon: MessageCircle, href: siteConfig.social.twitter, label: "Twitter" },
  { icon: Play, href: siteConfig.social.youtube, label: "YouTube" },
  { icon: Briefcase, href: siteConfig.social.linkedin, label: "LinkedIn" },
];

export function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">
      {/* CTA Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-blue-800">
        <div className="max-w-7xl mx-auto px-4 py-12 lg:py-16 text-center">
          <h2 className="text-2xl lg:text-4xl font-bold text-white mb-4">
            Ready to Bring Your Vision to Life?
          </h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            Let&apos;s create something extraordinary together. Get in touch with us today for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/booking"
              className="inline-flex items-center justify-center h-12 px-8 rounded-lg bg-yellow-500 hover:bg-yellow-400 text-black font-semibold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Book a Session
            </Link>
            <Link
              href="/quotation"
              className="inline-flex items-center justify-center h-12 px-8 rounded-lg border-2 border-white text-white hover:bg-white hover:text-blue-700 font-semibold transition-all"
            >
              Get a Quotation
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-lg">
                <img src="/images/logo.png" alt="Reality Media" className="w-8 h-8 object-contain" />
              </div>
              <div>
                <p className="font-bold text-white text-base leading-tight">{siteConfig.name}</p>
                <p className="text-xs text-gray-400 leading-tight">Digital Prints & Advertisement</p>
              </div>
            </Link>
            <p className="text-sm text-gray-400 mb-6 leading-relaxed">
              {siteConfig.description.substring(0, 160)}...
            </p>
            <div className="space-y-3 text-sm">
              <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="w-4 h-4 text-blue-400" /> {siteConfig.phone}
              </a>
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="w-4 h-4 text-blue-400" /> {siteConfig.email}
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                <span>{siteConfig.address}</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-6">Our Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href + link.label}>
                  <Link href={link.href} className="text-sm hover:text-white hover:pl-1 transition-all">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-6">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href + link.label}>
                  <Link href={link.href} className="text-sm hover:text-white hover:pl-1 transition-all">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.href + link.label}>
                  <Link href={link.href} className="text-sm hover:text-white hover:pl-1 transition-all">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} {siteConfig.fullName}. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-9 h-9 rounded-full bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition-colors"
              >
                <social.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
