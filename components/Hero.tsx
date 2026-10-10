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
  // Split name for visual punch
  const nameParts = siteMeta.name.split(" ");
  const firstName = nameParts[0] || siteMeta.name;
  const lastName = nameParts.slice(1).join(" ");

  const imageSrc = hero.profile_image && hero.profile_image.trim().length > 0
    ? hero.profile_image
    : "/profile.jpg";

  return (
    <section className="relative bg-[#000000] text-white overflow-hidden pt-28 md:pt-36 lg:pt-40 pb-20 md:pb-28 lg:pb-32">
      <div className="max-w-container mx-auto px-6 sm:px-8 lg:px-12 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Name, Title & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="w-full min-w-0 flex flex-col justify-center text-left lg:col-span-6 xl:col-span-6 z-10"
          >
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 w-fit mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] sm:text-xs font-semibold text-gray-300 tracking-wider uppercase">
                Available for New Projects
              </span>
            </div>

            {/* Massive Name */}
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl 2xl:text-7xl tracking-tight leading-[1.04] text-white">
              <span className="block">{firstName}</span>
              {lastName && (
                <span className="block text-white whitespace-nowrap mt-1">
                  {lastName}
                </span>
              )}
            </h1>

            {/* Subtitle / Role Badge */}
            <p className="mt-5 text-sm sm:text-base lg:text-lg font-semibold tracking-wider uppercase text-primary max-w-xl leading-relaxed">
              {siteMeta.title}
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap gap-4 items-center">
              {/* Primary CTA */}
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-button bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-all shadow-md active:scale-95"
              >
                <span>{hero.cta_primary_label || "View My Work"}</span>
                <ArrowRight size={16} />
              </a>

              {/* Secondary CTA */}
              {contact.discovery_call_link && (
                <a
                  href={contact.discovery_call_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-button bg-white/10 hover:bg-white/15 text-white border border-white/15 text-sm font-medium transition-all active:scale-95"
                >
                  <Calendar size={16} className="text-primary" />
                  <span>{hero.cta_secondary_label || "Book a Discovery Call"}</span>
                </a>
              )}
            </div>
          </motion.div>

          {/* Right Column: Clean Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="w-full flex justify-center lg:justify-end items-center lg:col-span-6 xl:col-span-6 relative z-10"
          >
            <div className="relative w-full max-w-[440px] sm:max-w-[490px] lg:max-w-[520px]">
              {/* Clean Portrait Container */}
              <div className="relative w-full aspect-[1/1] overflow-hidden bg-[#000000]">
                <img
                  src={imageSrc}
                  alt={siteMeta.name}
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                  style={{
                    maskImage:
                      "linear-gradient(to bottom, black 0%, black 63%, rgba(0,0,0,0.75) 75%, rgba(0,0,0,0.3) 86%, transparent 94%, transparent 100%)",
                    WebkitMaskImage:
                      "linear-gradient(to bottom, black 0%, black 63%, rgba(0,0,0,0.75) 75%, rgba(0,0,0,0.3) 86%, transparent 94%, transparent 100%)",
                  }}
                />

                {/* Seamless full-width black fade across torso and shoulders */}
                <div
                  className="absolute inset-0 pointer-events-none z-10"
                  style={{
                    background: [
                      // Smooth blend on lower left shoulder (viewer's left)
                      "radial-gradient(ellipse 52% 40% at 0% 82%, #000000 0%, rgba(0,0,0,0.85) 30%, rgba(0,0,0,0.4) 65%, transparent 100%)",
                      // Soft blend on lower-right shoulder edge
                      "radial-gradient(ellipse 45% 34% at 100% 84%, #000000 0%, rgba(0,0,0,0.8) 30%, rgba(0,0,0,0.3) 65%, transparent 100%)",
                      // Full-width vertical fade across lower torso (starts at 63% to hide shoulders 5% more)
                      "linear-gradient(to bottom, transparent 0%, transparent 63%, rgba(0,0,0,0.18) 72%, rgba(0,0,0,0.55) 80%, rgba(0,0,0,0.85) 88%, #000000 93%, #000000 100%)",
                    ].join(", "),
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
