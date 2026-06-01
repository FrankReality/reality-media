"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/constants/site";
import { useScrollPosition } from "@/hooks";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Printing & Branding", href: "/services/printing" },
      { label: "Photography", href: "/services/photography" },
      { label: "Videography", href: "/services/videography" },
      { label: "Graphic Design", href: "/services/graphic-design" },
      { label: "Web & Digital", href: "/services/web-design" },
    ],
  },
  {
    label: "Portfolio",
    href: "/portfolio",
    children: [
      { label: "Photography", href: "/portfolio/photography" },
      { label: "Videography", href: "/portfolio/videography" },
      { label: "Graphic Design", href: "/portfolio/graphic-design" },
      { label: "Web Design", href: "/portfolio/web-design" },
      { label: "Printing", href: "/portfolio/printing" },
      { label: "T-Shirt Printing", href: "/portfolio/tshirt" },
    ],
  },
  { label: "Shop", href: "/shop" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { scrollY, scrollDirection } = useScrollPosition();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const isScrolled = scrollY > 50;
  const isHidden = scrollDirection === "down" && scrollY > 300;

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      {/* Top Bar */}
      <div className="hidden lg:block bg-blue-900 text-white/90 text-sm">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-1.5 hover:text-yellow-400 transition-colors">
              <Phone className="w-3.5 h-3.5" />
              {siteConfig.phone}
            </a>
            <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-1.5 hover:text-yellow-400 transition-colors">
              <Mail className="w-3.5 h-3.5" />
              {siteConfig.email}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span>{siteConfig.businessHours.weekdays}</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <motion.header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          isScrolled
            ? "bg-white/95 dark:bg-gray-950/95 backdrop-blur-xl shadow-lg"
            : "bg-white dark:bg-gray-950",
          isHidden && "-translate-y-full"
        )}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-lg group-hover:shadow-blue-500/30 transition-shadow">
                <img src="/images/logo.png" alt="Reality Media" className="w-8 h-8 object-contain" />
              </div>
              <div className="hidden sm:block">
                <p className="font-bold text-blue-900 dark:text-white text-sm lg:text-base leading-tight">
                  {siteConfig.name}
                </p>
                <p className="text-[10px] lg:text-xs text-gray-500 dark:text-gray-400 leading-tight">
                  Digital Prints & Advertisement
                </p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div
                  key={link.href}
                  className="relative group"
                  onMouseEnter={() => link.children && setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      "flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                      pathname === link.href || pathname.startsWith(link.href + "/")
                        ? "text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-950"
                        : "text-gray-700 dark:text-gray-300 hover:text-blue-700 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-900"
                    )}
                  >
                    {link.label}
                    {link.children && <ChevronDown className="w-3.5 h-3.5" />}
                  </Link>

                  {/* Dropdown */}
                  {link.children && (
                    <AnimatePresence>
                      {activeDropdown === link.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.15 }}
                          className="absolute top-full left-0 pt-2"
                        >
                          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-100 dark:border-gray-800 p-2 min-w-[220px]">
                            {link.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                className={cn(
                                  "block px-4 py-2.5 text-sm rounded-lg transition-colors",
                                  pathname === child.href
                                    ? "text-blue-700 bg-blue-50 dark:text-blue-400 dark:bg-blue-950"
                                    : "text-gray-600 dark:text-gray-400 hover:text-blue-700 hover:bg-gray-50 dark:hover:bg-gray-800"
                                )}
                              >
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-3">
              <Link href="/quotation">
                <Button variant="outline" size="sm">Get Quote</Button>
              </Link>
              <Link href="/booking">
                <Button variant="premium" size="sm">Book Now</Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-[80%] max-w-sm bg-white dark:bg-gray-950 shadow-2xl overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
                      <img src="/images/logo.png" alt="Reality Media" className="w-8 h-8 object-contain" />
                    </div>
                    <span className="font-bold text-blue-900 dark:text-white">{siteConfig.name}</span>
                  </div>
                  <button onClick={() => setMobileOpen(false)} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="space-y-1">
                  {navLinks.map((link) => (
                    <div key={link.href}>
                      <Link
                        href={link.href}
                        className={cn(
                          "block px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                          pathname === link.href
                            ? "text-blue-700 bg-blue-50 dark:text-blue-400 dark:bg-blue-950"
                            : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900"
                        )}
                      >
                        {link.label}
                      </Link>
                      {link.children && (
                        <div className="ml-4 border-l-2 border-gray-100 dark:border-gray-800 pl-4 mt-1 mb-2 space-y-1">
                          {link.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className={cn(
                                "block px-3 py-2 text-sm rounded-lg transition-colors",
                                pathname === child.href
                                  ? "text-blue-700 bg-blue-50 dark:text-blue-400 dark:bg-blue-950"
                                  : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                              )}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </nav>

                <div className="mt-8 space-y-3">
                  <Link href="/quotation" className="block">
                    <Button variant="outline" className="w-full">Get a Quotation</Button>
                  </Link>
                  <Link href="/booking" className="block">
                    <Button variant="premium" className="w-full">Book Now</Button>
                  </Link>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-800 space-y-3 text-sm text-gray-500">
                  <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-2">
                    <Phone className="w-4 h-4" /> {siteConfig.phone}
                  </a>
                  <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2">
                    <Mail className="w-4 h-4" /> {siteConfig.email}
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
