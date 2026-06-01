"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks";
import { useCounter } from "@/hooks";
import { useEffect } from "react";

interface CounterItem {
  label: string;
  value: number;
  suffix?: string;
}

export function AnimatedCounters({ items }: { items: CounterItem[] }) {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-400 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400 rounded-full blur-3xl" />
      </div>
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, index) => (
            <CounterItem key={item.label} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CounterItem({ item, index }: { item: CounterItem; index: number }) {
  const { ref, isInView } = useInView();
  const { count, startCounting } = useCounter(item.value, 2000);

  useEffect(() => {
    if (isInView) startCounting();
  }, [isInView, startCounting]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="text-center"
    >
      <div className="text-4xl lg:text-5xl font-bold text-white mb-2">
        {count.toLocaleString()}
        <span className="text-yellow-400">{item.suffix}</span>
      </div>
      <div className="text-blue-200 text-sm lg:text-base">{item.label}</div>
    </motion.div>
  );
}
