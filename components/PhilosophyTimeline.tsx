"use client";

import React from "react";
import { PhilosophyData, TimelineItem, ContactData } from "@/lib/content";
import { ArrowUpRight, CheckCircle2, Calendar } from "lucide-react";
import { motion } from "framer-motion";

interface PhilosophyTimelineProps {
  philosophyTitle: string;
  timelineTitle: string;
  philosophy: PhilosophyData;
  timeline: TimelineItem[];
  contact: ContactData;
}

export const PhilosophyTimeline: React.FC<PhilosophyTimelineProps> = ({
  philosophyTitle,
  timelineTitle,
  philosophy,
  timeline,
  contact,
}) => {
  return (
    <section id="philosophy" className="bg-white py-20 md:py-28 lg:py-32">
      <div className="max-w-container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Philosophy narrative + CTA & Sleek Mockup Graphic */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="lg:col-span-5 flex flex-col"
          >
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
              {philosophyTitle}
            </h2>

            {philosophy.subtitle && (
              <p className="mt-5 text-base sm:text-lg lg:text-xl text-ink/80 leading-relaxed font-normal">
                {philosophy.subtitle}
              </p>
            )}

            {philosophy.paragraphs && philosophy.paragraphs.length > 0 && (
              <div className="mt-6 space-y-4 text-muted text-base sm:text-lg leading-[1.6]">
                {philosophy.paragraphs.map((para, i) => {
                  // If text contains **The result:**
                  if (para.includes("**The result:**")) {
                    const parts = para.split("**The result:**");
                    return (
                      <div
                        key={i}
                        className="p-4 rounded-card bg-[#E6F2FF]/60 border border-primary/20 text-ink text-sm sm:text-base font-medium mt-6"
                      >
                        <span className="text-primary font-bold">The result: </span>
                        <span className="text-ink">{parts[1]}</span>
                      </div>
                    );
                  }
                  return <p key={i}>{para}</p>;
                })}
              </div>
            )}

            <div className="mt-8 flex items-center gap-4">
              <a
                href={contact.discovery_call_link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-button bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-all shadow-sm active:scale-95"
              >
                <span>Schedule A Call</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Stacked Timeline with Dividers */}
          <div id="timeline" className="lg:col-span-7 pt-2 lg:pt-0">
            <div className="flex items-center justify-between pb-6 border-b border-border-divider">
              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-ink">
                {timelineTitle}
              </h3>
              <span className="text-xs sm:text-sm font-medium text-muted">
                Proven Native & Full-Stack Track Record
              </span>
            </div>

            <div className="divide-y divide-border-divider">
              {timeline.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.1,
                    ease: [0.21, 0.47, 0.32, 0.98],
                  }}
                  className="py-8 sm:py-10 group hover:bg-gray-50/70 transition-colors px-2 rounded-lg"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-baseline">
                    {/* Time on left (muted) */}
                    <div className="md:col-span-4">
                      <span className="text-sm font-semibold text-muted tracking-wide block">
                        {item.time}
                      </span>
                    </div>

                    {/* Title (bold ink) & Description (muted) on right */}
                    <div className="md:col-span-8">
                      <div className="flex items-center justify-between">
                        <h4 className="font-heading font-bold text-lg sm:text-xl text-ink group-hover:text-primary transition-colors">
                          {item.title}
                        </h4>
                        <ArrowUpRight
                          size={18}
                          className="text-muted group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0"
                        />
                      </div>
                      <p className="mt-2.5 text-sm sm:text-base text-muted leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhilosophyTimeline;
