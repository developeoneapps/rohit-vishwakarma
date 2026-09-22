"use client";

import React from "react";
import { StatItem } from "@/lib/content";
import { motion } from "framer-motion";

interface StatsProps {
  stats: StatItem[];
}

export const Stats: React.FC<StatsProps> = ({ stats }) => {
  return (
    <section className="bg-primary text-white py-10 md:py-14 relative z-20">
      <div className="max-w-container mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12"
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] },
                },
              }}
              className="flex flex-col items-center lg:items-start text-center lg:text-left"
            >
              <span className="font-heading font-extrabold text-4xl sm:text-5xl tracking-tight text-white">
                {stat.value}
              </span>
              <span className="mt-2 text-sm sm:text-base font-normal text-white/90 leading-snug max-w-[220px]">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;
