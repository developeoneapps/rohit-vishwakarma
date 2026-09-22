"use client";

import React from "react";
import { TechStackCategory } from "@/lib/content";
import DynamicIcon from "./DynamicIcon";
import { motion } from "framer-motion";

interface TechStackProps {
  title: string;
  techStack: TechStackCategory[];
}

export const TechStack: React.FC<TechStackProps> = ({ title, techStack }) => {
  return (
    <section id="tech-stack" className="bg-[#E6F2FF] py-20 md:py-28">
      <div className="max-w-container mx-auto px-6 sm:px-8 lg:px-12">
        {/* Centered H2 Heading */}
        <div className="text-center max-w-2xl mx-auto">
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
            Battle-tested native mobile foundations powered by cutting-edge full-stack and AI workflows.
          </motion.p>
        </div>

        {/* Categories Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {techStack.map((categoryGroup, catIdx) => (
            <motion.div
              key={catIdx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: catIdx * 0.1,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
              className="bg-white rounded-card p-6 sm:p-7 border border-blue-100/80 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-heading font-bold text-lg text-ink pb-4 border-b border-border-divider">
                  {categoryGroup.category}
                </h3>

                <div className="mt-5 space-y-3.5">
                  {categoryGroup.skills.map((skill, skillIdx) => (
                    <div
                      key={skillIdx}
                      className="group/skill flex items-center gap-3.5 p-2 rounded-xl hover:bg-blue-50/50 transition-all cursor-default"
                    >
                      {/* Clean tile showcasing the real authentic tech logo */}
                      <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 shadow-[0_1px_2px_rgba(0,0,0,0.04)] flex items-center justify-center flex-shrink-0 group-hover/skill:scale-110 group-hover/skill:bg-white group-hover/skill:border-blue-200 group-hover/skill:shadow-sm transition-all p-2">
                        <DynamicIcon name={skill.icon} size={22} />
                      </div>
                      <span className="font-semibold text-sm sm:text-base text-ink group-hover/skill:text-primary transition-colors">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
