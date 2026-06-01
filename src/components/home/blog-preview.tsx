"use client";

import Link from "next/link";
import { SectionReveal } from "@/components/shared/section-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const blogPosts = [
  {
    title: "10 Tips for Effective Business Branding in 2024",
    excerpt: "Discover the essential branding strategies that successful businesses use to stand out in a competitive market.",
    category: "Branding",
    date: "May 5, 2026",
    image: null,
    slug: "effective-business-branding-tips",
  },
  {
    title: "The Art of Product Photography",
    excerpt: "Learn how professional product photography can transform your e-commerce sales and brand perception.",
    category: "Photography",
    date: "April 28, 2026",
    image: null,
    slug: "art-of-product-photography",
  },
  {
    title: "Why Your Business Needs a Professional Website",
    excerpt: "A professional website is your most powerful marketing tool. Here's why you should invest in quality web design.",
    category: "Web Design",
    date: "April 20, 2026",
    image: null,
    slug: "why-professional-website",
  },
];

export function BlogPreview() {
  return (
    <section className="py-20 lg:py-32 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4">
        <SectionReveal>
          <SectionHeading
            badge="Blog"
            title="Latest Insights"
            description="Stay updated with the latest trends in design, branding, photography, and digital marketing."
          />
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogPosts.map((post, index) => (
            <SectionReveal key={post.slug} delay={index * 0.1}>
              <Link href={`/blog/${post.slug}`}>
                <article className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                  <div className="aspect-[16/10] bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-800 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-blue-400/50 text-6xl font-bold">{post.category.charAt(0)}</span>
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="bg-white/90 dark:bg-gray-900/90 text-gray-900 dark:text-white text-xs font-medium px-3 py-1 rounded-full">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-xs text-gray-500 mb-2">{post.date}</p>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center gap-1 mt-4 text-sm font-medium text-blue-600 dark:text-blue-400 group-hover:gap-2 transition-all">
                      Read More <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </article>
              </Link>
            </SectionReveal>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/blog">
            <Button variant="outline" size="lg">
              View All Posts <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
