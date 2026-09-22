"use client";

import React from "react";
import { ProcessItem } from "@/lib/content";
import DynamicIcon from "./DynamicIcon";
import { motion } from "framer-motion";

interface ProcessProps {
  title: string;
  process: ProcessItem[];
}

export const Process: React.FC<ProcessProps> = ({ title, process }) => {
  return (
    <section id="process" className="bg-[#E6F2FF] py-20 md:py-28">
      <div className="max-w-container mx-auto px-6 sm:px-8 lg:px-12">
        {/* Centered H2 Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-ink tracking-tight"
          >
            {title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-3.5 text-base sm:text-lg text-muted"
          >
            A high-velocity workflow combining rigorous architectural scoping, AI-accelerated execution, and veteran native polish.
          </motion.p>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {process.map((step, idx) => {
            const iconName =
              idx === 0 ? "step 1" : idx === 1 ? "step 2" : "step 3";

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.15,
                  ease: [0.21, 0.47, 0.32, 0.98],
                }}
                className="bg-white rounded-card p-8 sm:p-9 border border-blue-100/70 flex flex-col items-center text-center relative group hover:border-primary/40 transition-colors"
              >
                {/* Step Label in #0A70EB */}
                <span className="text-sm font-bold text-primary tracking-wider uppercase mb-5">
                  {step.step_number}
                </span>

                {/* Blue rounded-square icon tile (~14px radius, solid #0A70EB fill, white linework icon) */}
                <div className="w-14 h-14 rounded-tile bg-primary flex items-center justify-center text-white mb-6 group-hover:scale-105 transition-transform">
                  <DynamicIcon name={iconName} size={26} className="text-white" />
                </div>

                {/* Bold Title */}
                <h3 className="font-heading font-bold text-xl text-ink mb-3.5">
                  {step.title}
                </h3>

                {/* Muted Description */}
                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Process;
