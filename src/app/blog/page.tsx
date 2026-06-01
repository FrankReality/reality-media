"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, Calendar, User, ArrowRight, Tag, Clock } from "lucide-react";
import { SectionReveal } from "@/components/shared/section-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const blogCategories = ["All", "Industry News", "Tips & Tutorials", "Behind the Scenes", "Case Studies", "Company Updates"];

const blogPosts = [
  {
    id: "1",
    title: "10 Tips for Effective Business Branding in 2026",
    excerpt: "Discover the essential branding strategies that successful businesses use to stand out in today's competitive market and build lasting customer relationships.",
    category: "Tips & Tutorials",
    date: "May 5, 2026",
    author: "Reality Media",
    readTime: "5 min read",
    slug: "effective-business-branding-tips",
    gradient: "from-blue-400 to-blue-600",
    featured: true,
  },
  {
    id: "2",
    title: "The Art of Product Photography: A Complete Guide",
    excerpt: "Learn how professional product photography can transform your e-commerce sales and elevate your brand perception.",
    category: "Tips & Tutorials",
    date: "April 28, 2026",
    author: "Reality Media",
    readTime: "8 min read",
    slug: "art-of-product-photography",
    gradient: "from-amber-400 to-orange-500",
    featured: false,
  },
  {
    id: "3",
    title: "Why Your Business Needs a Professional Website in 2026",
    excerpt: "A professional website is your most powerful marketing tool. Here's why investing in quality web design pays off.",
    category: "Industry News",
    date: "April 20, 2026",
    author: "Reality Media",
    readTime: "6 min read",
    slug: "why-professional-website",
    gradient: "from-emerald-400 to-teal-500",
    featured: false,
  },
  {
    id: "4",
    title: "Behind the Scenes: A Wedding Photography Story",
    excerpt: "Go behind the scenes with our photography team as we capture a beautiful Ghanaian wedding celebration.",
    category: "Behind the Scenes",
    date: "April 15, 2026",
    author: "Reality Media",
    readTime: "4 min read",
    slug: "wedding-photography-behind-scenes",
    gradient: "from-pink-400 to-rose-500",
    featured: false,
  },
  {
    id: "5",
    title: "Case Study: How We Rebranded a Accra-based Startup",
    excerpt: "A detailed look at how our team transformed a tech startup's brand identity from concept to execution.",
    category: "Case Studies",
    date: "April 8, 2026",
    author: "Reality Media",
    readTime: "10 min read",
    slug: "lagos-startup-rebrand",
    gradient: "from-purple-400 to-indigo-500",
    featured: false,
  },
  {
    id: "6",
    title: "Reality Media Opens New Studio in East Legon",
    excerpt: "We're excited to announce the opening of our newest state-of-the-art creative studio in East Legon, Accra.",
    category: "Company Updates",
    date: "March 30, 2026",
    author: "Reality Media",
    readTime: "3 min read",
    slug: "new-studio-victoria-island",
    gradient: "from-yellow-400 to-yellow-600",
    featured: false,
  },
];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredPost = blogPosts.find((p) => p.featured);
  const regularPosts = filteredPosts.filter((p) => !p.featured || selectedCategory !== "All");

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 right-20 w-72 h-72 bg-yellow-400 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">Our Blog</h1>
            <p className="text-blue-200/70 max-w-2xl mx-auto text-lg">
              Insights, tips, and stories from our creative team.
            </p>
            <div className="flex items-center justify-center gap-2 mt-6 text-sm text-blue-300">
              <Link href="/" className="hover:text-white">Home</Link><span>/</span>
              <span className="text-white">Blog</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-12 lg:py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4">
          {/* Search and Categories */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4 mb-12">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
                className="pl-10"
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {blogCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? "bg-blue-600 text-white shadow-lg"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Featured Post */}
          {featuredPost && selectedCategory === "All" && (
            <SectionReveal>
              <Link href={`/blog/${featuredPost.slug}`}>
                <div className="group relative rounded-2xl overflow-hidden mb-12 bg-gradient-to-br from-blue-600 to-blue-800 min-h-[300px] lg:min-h-[400px] flex items-end">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="relative z-10 p-8 lg:p-12 w-full">
                    <span className="inline-block bg-yellow-400 text-blue-900 text-xs font-bold px-3 py-1 rounded-full mb-4">
                      Featured
                    </span>
                    <h2 className="text-2xl lg:text-4xl font-bold text-white mb-3 group-hover:text-yellow-400 transition-colors">
                      {featuredPost.title}
                    </h2>
                    <p className="text-white/70 mb-4 max-w-2xl text-sm lg:text-base">{featuredPost.excerpt}</p>
                    <div className="flex items-center gap-4 text-sm text-white/60">
                      <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {featuredPost.date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {featuredPost.readTime}</span>
                    </div>
                    <div className="flex items-center gap-1 mt-4 text-yellow-400 font-medium group-hover:gap-2 transition-all">
                      Read Article <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            </SectionReveal>
          )}

          {/* Blog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.filter((p) => selectedCategory !== "All" || !p.featured).map((post, index) => (
              <SectionReveal key={post.id} delay={index * 0.05}>
                <Link href={`/blog/${post.slug}`}>
                  <article className="group bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-all h-full flex flex-col">
                    <div className={`aspect-[16/10] bg-gradient-to-br ${post.gradient} relative overflow-hidden`}>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-white/20 text-7xl font-bold">{post.title.charAt(0)}</span>
                      </div>
                      <div className="absolute top-4 left-4">
                        <span className="bg-white/90 dark:bg-gray-900/90 text-gray-900 dark:text-white text-xs font-medium px-3 py-1 rounded-full">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                        <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3 flex-1">{post.excerpt}</p>
                      <div className="flex items-center gap-1 mt-4 text-sm font-medium text-blue-600 dark:text-blue-400 group-hover:gap-2 transition-all">
                        Read More <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </article>
                </Link>
              </SectionReveal>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-16">
              <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No articles found</h3>
              <p className="text-gray-500">Try a different search term or category.</p>
            </div>
          )}

          {/* Newsletter */}
          <SectionReveal delay={0.3}>
            <div className="mt-16 bg-gradient-to-r from-blue-50 to-yellow-50 dark:from-blue-950/50 dark:to-yellow-950/50 rounded-2xl p-8 lg:p-12 text-center">
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-3">Subscribe to Our Newsletter</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
                Get the latest insights, tips, and updates delivered straight to your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <Input placeholder="Enter your email" type="email" className="flex-1" />
                <Button variant="premium">Subscribe</Button>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
