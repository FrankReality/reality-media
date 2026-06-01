"use client";

import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  children?: ReactNode;
  className?: string;
}

export function SectionHeading({
  badge,
  title,
  description,
  align = "center",
  children,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12 lg:mb-16",
        align === "center" && "text-center",
        className
      )}
    >
      {badge && (
        <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-sm font-medium mb-4">
          {badge}
        </span>
      )}
      <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
        {title}
      </h2>
      {description && (
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl text-base lg:text-lg leading-relaxed mx-auto">
          {description}
        </p>
      )}
      {children}
    </div>
  );
}
