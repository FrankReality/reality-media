"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingCart, Search, Filter, Tag, Package, Star, MessageCircle } from "lucide-react";
import Image from "next/image";
import { SectionReveal } from "@/components/shared/section-reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getWhatsAppLink } from "@/lib/utils";

const categories = ["All", "T-Shirts", "Mugs", "Pens", "Stickers", "Business Cards", "Banners", "Roll-Up Stands", "Souvenirs", "Promotional"];

const products = [
  { id: "1", name: "Custom T-Shirt", slug: "custom-t-shirt", category: "T-Shirts", price: 5000, image: "/images/portfolio/tshirt/0444159b-f3ea-4b0d-99b5-da3d0ec4d1e0.jfif", rating: 4.8, badge: "Popular", gradient: "from-blue-400 to-blue-600" },
  { id: "2", name: "Branded Mug", slug: "branded-mug", category: "Mugs", price: 3000, image: null, rating: 4.9, badge: null, gradient: "from-yellow-400 to-orange-500" },
  { id: "3", name: "Business Card Set (100)", slug: "business-cards-100", category: "Business Cards", price: 8000, image: null, rating: 4.7, badge: "Best Seller", gradient: "from-gray-700 to-gray-900" },
  { id: "4", name: "Roll-Up Banner Stand", slug: "roll-up-banner", category: "Roll-Up Stands", price: 25000, image: null, rating: 4.6, badge: null, gradient: "from-purple-400 to-purple-600" },
  { id: "5", name: "Custom Sticker Pack (50)", slug: "custom-stickers-50", category: "Stickers", price: 4000, image: null, rating: 4.8, badge: null, gradient: "from-green-400 to-emerald-500" },
  { id: "6", name: "Flex Banner (3x6ft)", slug: "flex-banner-3x6", category: "Banners", price: 15000, image: null, rating: 4.5, badge: null, gradient: "from-red-400 to-red-600" },
  { id: "7", name: "Branded Pen Set (20)", slug: "branded-pens-20", category: "Pens", price: 6000, image: null, rating: 4.4, badge: null, gradient: "from-indigo-400 to-indigo-600" },
  { id: "8", name: "Event Souvenir Pack", slug: "event-souvenir-pack", category: "Souvenirs", price: 12000, image: null, rating: 4.7, badge: "New", gradient: "from-pink-400 to-rose-500" },
  { id: "9", name: "Corporate Branding Kit", slug: "corporate-branding-kit", category: "Promotional", price: 50000, image: null, rating: 5.0, badge: "Premium", gradient: "from-yellow-500 to-yellow-700" },
  { id: "10", name: "Poster A1 Size", slug: "poster-a1", category: "Promotional", price: 2500, image: null, rating: 4.6, badge: null, gradient: "from-teal-400 to-teal-600" },
  { id: "11", name: "Custom Tote Bag", slug: "custom-tote-bag", category: "T-Shirts", price: 3500, image: "/images/portfolio/tshirt/661efe2c-e6e8-49b4-8301-408d89b5f00b.jfif", rating: 4.8, badge: null, gradient: "from-cyan-400 to-cyan-600" },
  { id: "12", name: "Photo Mug Premium", slug: "photo-mug-premium", category: "Mugs", price: 4500, image: null, rating: 4.9, badge: "Popular", gradient: "from-amber-400 to-amber-600" },
];

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [cartCount, setCartCount] = useState(0);

  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const formatPrice = (price: number) => new Intl.NumberFormat("en-GH", { style: "currency", currency: "GHS" }).format(price);

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-20 w-72 h-72 bg-yellow-400 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">Our Shop</h1>
            <p className="text-blue-200/70 max-w-2xl mx-auto text-lg">
              Quality customized products for your business and personal needs.
            </p>
            <div className="flex items-center justify-center gap-2 mt-6 text-sm text-blue-300">
              <Link href="/" className="hover:text-white">Home</Link><span>/</span>
              <span className="text-white">Shop</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-12 lg:py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4">
          {/* Search and Cart */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="pl-10"
              />
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-500">{filteredProducts.length} products</span>
              <div className="flex items-center gap-1.5 bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-lg">
                <ShoppingCart className="w-4 h-4" />
                <span className="text-sm font-medium">{cartCount}</span>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => (
              <SectionReveal key={product.id} delay={index * 0.05}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="group bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-all"
                >
                  <div className={`aspect-square ${product.image ? "bg-gray-100" : `bg-gradient-to-br ${product.gradient}`} relative overflow-hidden`}>
                    {product.image ? (
                      <Image src={product.image} alt={product.name} fill className="object-cover" sizes="25vw" />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Package className="w-16 h-16 text-white/30" />
                      </div>
                    )}
                    {product.badge && (
                      <span className="absolute top-3 left-3 bg-yellow-400 text-blue-900 text-xs font-bold px-3 py-1 rounded-full">
                        {product.badge}
                      </span>
                    )}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <button
                        onClick={() => setCartCount((c) => c + 1)}
                        className="bg-white text-gray-900 px-6 py-2.5 rounded-lg font-medium text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform shadow-lg"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-gray-500 mb-1">{product.category}</p>
                    <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 transition-colors">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-1 mb-2">
                      <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs text-gray-500">{product.rating}</span>
                    </div>
                    <p className="text-lg font-bold text-blue-600 dark:text-blue-400">{formatPrice(product.price)}</p>
                    <div className="flex gap-2 mt-3">
                      <button
                        onClick={() => setCartCount((c) => c + 1)}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm py-2 rounded-lg font-medium transition-colors"
                      >
                        Add to Cart
                      </button>
                      <a
                        href={getWhatsAppLink(`Hi, I'm interested in ${product.name}. Can you provide more details?`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-green-600 hover:bg-green-700 text-white p-2 rounded-lg transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </SectionReveal>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No products found</h3>
              <p className="text-gray-500">Try a different category or search term.</p>
            </div>
          )}

          {/* Order via WhatsApp */}
          <SectionReveal delay={0.3}>
            <div className="mt-16 bg-green-50 dark:bg-green-900/20 rounded-2xl p-8 text-center">
              <MessageCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Prefer to Order via WhatsApp?</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
                Send us a message with your order details and we&apos;ll process it directly.
              </p>
              <a href={getWhatsAppLink("Hello! I'd like to place an order.")} target="_blank" rel="noopener noreferrer">
                <Button variant="whatsapp" size="lg">
                  <MessageCircle className="w-5 h-5" /> Order via WhatsApp
                </Button>
              </a>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
