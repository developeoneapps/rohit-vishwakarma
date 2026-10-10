"use client";

import React from "react";
import Link from "next/link";
import { FooterData, ContactData, SocialLink, SiteMeta } from "@/lib/content";
import DynamicIcon from "./DynamicIcon";
import { ArrowUpRight, Mail, Calendar, Heart } from "lucide-react";
import { motion } from "framer-motion";

interface FooterProps {
  footer: FooterData;
  contact: ContactData;
  socials: SocialLink[];
  siteMeta: SiteMeta;
}

export const Footer: React.FC<FooterProps> = ({
  footer,
  contact,
  socials,
  siteMeta,
}) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#12151D] text-white pt-24 pb-12 border-t border-white/10">
      <div className="max-w-container mx-auto px-6 sm:px-8 lg:px-12">
        {/* Top Block: Massive H2 CTA + Two Buttons */}
        <div className="pb-20 border-b border-white/10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-base">
                <span>{siteMeta.name.charAt(0) || "P"}</span>
              </div>
              <span className="font-heading font-semibold text-gray-300 text-sm tracking-wide uppercase">
                {siteMeta.name} — Portfolio
              </span>
            </div>

            <h2 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight">
              {footer.heading}
            </h2>

            <p className="mt-5 text-lg text-gray-400 font-normal max-w-xl">
              Ready to ship your next-generation native app or full-stack MVP in record time? Let&apos;s talk architecture and timelines.
            </p>

            {/* CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              {/* Primary Footer CTA */}
              <a
                href={contact.discovery_call_link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-button bg-primary hover:bg-primary-hover text-white text-base font-semibold transition-all shadow-md active:scale-95"
              >
                <Calendar size={18} />
                <span>{footer.cta_primary_label}</span>
                <ArrowUpRight size={17} />
              </a>

              {/* Secondary Footer CTA */}
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-button bg-white/10 hover:bg-white/15 text-white border border-white/15 text-base font-medium transition-all active:scale-95"
              >
                <Mail size={18} className="text-primary" />
                <span>{footer.cta_secondary_label}</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col lg:flex-row items-center justify-between gap-6 text-sm text-gray-400">
          {/* Left: Copyright */}
          <div>
            <p>
              &copy; {currentYear} {siteMeta.name}. All rights reserved.
            </p>
          </div>

          {/* Center: Legal Pages */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm text-gray-400">
            <Link
              href="/privacy-policy"
              className="hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              Privacy Policy
            </Link>
            <span className="text-gray-600">•</span>
            <Link
              href="/terms-of-service"
              className="hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              Terms &amp; Services
            </Link>
            <span className="text-gray-600">•</span>
            <Link
              href="/refund-policy"
              className="hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              Refund Policy
            </Link>
          </div>

          {/* Right: Email & Social Links */}
          <div className="flex items-center gap-6">
            <a
              href={`mailto:${contact.email}`}
              className="text-gray-300 hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              {contact.email}
            </a>

            <div className="flex items-center gap-3">
              {socials
                .filter(
                  (s) =>
                    s.icon !== "twitter" &&
                    s.icon !== "x" &&
                    !s.name.toLowerCase().includes("twitter") &&
                    !s.name.toLowerCase().includes("x (")
                )
                .map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.name}
                    className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-gray-300 hover:text-white transition-colors"
                  >
                    <DynamicIcon name={social.icon} size={16} />
                  </a>
                ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
