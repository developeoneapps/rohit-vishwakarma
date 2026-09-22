"use client";

import React, { useState } from "react";
import { FAQItem } from "@/lib/content";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FAQProps {
  title: string;
  faq: FAQItem[];
}

export const FAQ: React.FC<FAQProps> = ({ title, faq }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // first item open by default

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="bg-white py-20 md:py-28 lg:py-32">
      <div className="max-w-container mx-auto px-6 sm:px-8 lg:px-12">
        {/* Centered H2 */}
        <div className="text-center max-w-xl mx-auto mb-14">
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
            className="mt-3 text-base sm:text-lg text-muted"
          >
            Clear answers about my process, turnaround speed, and code ownership.
          </motion.p>
        </div>

        {/* Narrow Max-Width Container (~800px) */}
        <div className="max-w-[800px] mx-auto divide-y divide-border-divider border-y border-border-divider">
          {faq.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div key={idx} className="py-6 sm:py-7">
                <button
                  type="button"
                  onClick={() => toggleAccordion(idx)}
                  className="w-full flex items-center justify-between gap-4 text-left group focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-heading font-bold text-lg sm:text-xl text-ink group-hover:text-primary transition-colors">
                    {item.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 bg-primary/10 text-primary" : "bg-gray-100 text-muted"
                    }`}
                  >
                    <ChevronDown size={18} />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                      className="overflow-hidden"
                    >
                      <p className="pt-4 text-sm sm:text-base text-muted leading-relaxed font-normal">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
