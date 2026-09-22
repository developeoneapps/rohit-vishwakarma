"use client";

import React from "react";
import { SiteMeta, HeroData, ContactData } from "@/lib/content";
import { ArrowRight, Calendar } from "lucide-react";
import { motion } from "framer-motion";

interface HeroProps {
  siteMeta: SiteMeta;
  hero: HeroData;
  contact: ContactData;
}

export const Hero: React.FC<HeroProps> = ({ siteMeta, hero, contact }) => {
  // Split name for visual punch if 2 or more words
  const nameParts = siteMeta.name.split(" ");
  const firstName = nameParts[0] || siteMeta.name;
  const lastName = nameParts.slice(1).join(" ");

  const hasImage = Boolean(hero.profile_image && hero.profile_image.trim().length > 0);

  return (
    <section
      className={`relative bg-[#12151D] text-white overflow-hidden flex flex-col ${
        hasImage
          ? "pt-24 md:pt-28 lg:pt-32 pb-0 min-h-[620px] lg:min-h-[700px] xl:min-h-[760px] justify-end"
          : "pt-28 md:pt-36 lg:pt-40 pb-20 md:pb-24 lg:pb-28 min-h-[520px] lg:min-h-[580px] justify-center"
      }`}
    >
      <div className="max-w-container mx-auto px-6 sm:px-8 lg:px-12 relative z-10 w-full">
        {hasImage ? (
          /* 3-Column Layout with Center Portrait */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-end">
            {/* Left Column: Identity & Name (H1) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="w-full min-w-0 flex flex-col justify-center text-left lg:col-span-4 z-10 lg:self-center lg:pb-16 xl:pb-20"
            >
              {/* Availability Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 w-fit mb-5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[11px] sm:text-xs font-semibold text-gray-300 tracking-wider uppercase">
                  Available for New Projects
                </span>
              </div>

              {/* Massive Name */}
              <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-4xl xl:text-5xl 2xl:text-6xl tracking-tight leading-[1.05] text-white">
                <span className="block">{firstName}</span>
                {lastName && (
                  <span className="block text-white whitespace-nowrap mt-1">
                    {lastName}
                  </span>
                )}
              </h1>

              {/* Subtitle / Role Badge */}
              <p className="mt-4 text-xs sm:text-sm font-semibold tracking-wider uppercase text-gray-400 max-w-xs leading-relaxed">
                {siteMeta.title}
              </p>
            </motion.div>

            {/* Center Column: Portrait Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="w-full lg:col-span-4 flex justify-center items-end relative z-10 self-end overflow-visible"
            >
              <div className="relative flex items-end justify-center overflow-visible">
                <div className="absolute inset-0 bg-primary/25 blur-3xl rounded-full transform -translate-y-8 pointer-events-none scale-110" />

                <img
                  src={hero.profile_image}
                  alt={siteMeta.name}
                  className="relative z-10 w-auto h-[380px] sm:h-[460px] md:h-[520px] lg:h-[580px] xl:h-[640px] 2xl:h-[700px] max-w-none object-contain object-bottom drop-shadow-2xl"
                  loading="eager"
                />

                <div className="hidden lg:block absolute bottom-0 inset-x-0 h-8 bg-gradient-to-t from-[#12151D] to-transparent z-20 pointer-events-none" />
              </div>
            </motion.div>

            {/* Right Column: Headline, Bio & CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="w-full min-w-0 flex flex-col justify-center text-left lg:col-span-4 z-10 lg:self-center lg:pb-16 xl:pb-20 lg:pl-2 xl:pl-4"
            >
              <h2 className="font-heading font-bold text-2xl sm:text-3xl lg:text-3xl xl:text-4xl text-primary leading-tight">
                {hero.headline}
              </h2>

              <p className="mt-4 text-sm sm:text-base lg:text-base xl:text-lg text-gray-300 leading-relaxed font-normal">
                {hero.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-3.5 items-center">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-button bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-all shadow-md active:scale-95"
                >
                  <span>{hero.cta_primary_label}</span>
                  <ArrowRight size={16} />
                </a>

                {hero.cta_secondary_label && contact.discovery_call_link && (
                  <a
                    href={contact.discovery_call_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-button bg-white/10 hover:bg-white/15 text-white border border-white/15 text-sm font-medium transition-all active:scale-95"
                  >
                    <Calendar size={16} className="text-primary" />
                    <span>{hero.cta_secondary_label}</span>
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        ) : (
          /* Clean, Expansive 2-Column Layout (No Portrait) */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Column: Identity & Name (H1) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="w-full min-w-0 flex flex-col justify-center text-left lg:col-span-6 z-10"
            >
              {/* Availability Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 w-fit mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-semibold text-gray-300 tracking-wider uppercase">
                  Available for New Projects
                </span>
              </div>

              {/* Massive Name */}
              <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl tracking-tight leading-[1.04] text-white">
                <span className="block">{firstName}</span>
                {lastName && (
                  <span className="block text-white whitespace-nowrap mt-1">
                    {lastName}
                  </span>
                )}
              </h1>

              {/* Subtitle / Role Badge */}
              <p className="mt-5 text-sm sm:text-base font-semibold tracking-wider uppercase text-gray-400 max-w-md leading-relaxed">
                {siteMeta.title}
              </p>
            </motion.div>

            {/* Right Column: Headline, Description & CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="w-full min-w-0 flex flex-col justify-center text-left lg:col-span-6 z-10 lg:pl-4 xl:pl-8"
            >
              {/* H2 Headline in accent color */}
              <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-4xl xl:text-5xl text-primary leading-tight">
                {hero.headline}
              </h2>

              {/* Description */}
              <p className="mt-5 text-base sm:text-lg text-gray-300 leading-relaxed font-normal max-w-xl">
                {hero.description}
              </p>

              {/* CTAs */}
              <div className="mt-8 flex flex-wrap gap-4 items-center">
                {/* Primary CTA */}
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-button bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-all shadow-md active:scale-95"
                >
                  <span>{hero.cta_primary_label}</span>
                  <ArrowRight size={16} />
                </a>

                {/* Secondary CTA */}
                {hero.cta_secondary_label && contact.discovery_call_link && (
                  <a
                    href={contact.discovery_call_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-button bg-white/10 hover:bg-white/15 text-white border border-white/15 text-sm font-medium transition-all active:scale-95"
                  >
                    <Calendar size={16} className="text-primary" />
                    <span>{hero.cta_secondary_label}</span>
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;
