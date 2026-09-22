"use client";

import React, { useState, useEffect } from "react";
import { SiteMeta, SocialLink, ContactData } from "@/lib/content";
import DynamicIcon from "./DynamicIcon";
import { Menu, X, ArrowUpRight } from "lucide-react";

interface NavbarProps {
  siteMeta: SiteMeta;
  socials: SocialLink[];
  contact: ContactData;
}

export const Navbar: React.FC<NavbarProps> = ({ siteMeta, socials, contact }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Philosophy", href: "#philosophy" },
    { label: "Timeline", href: "#timeline" },
    { label: "Tech Stack", href: "#tech-stack" },
    { label: "Projects", href: "#projects" },
    { label: "Process", href: "#process" },
    { label: "FAQ", href: "#faq" },
  ];

  const filteredSocials = socials.filter(
    (s) =>
      s.icon !== "twitter" &&
      s.icon !== "x" &&
      !s.name.toLowerCase().includes("twitter") &&
      !s.name.toLowerCase().includes("x (")
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#12151D]/90 backdrop-blur-md py-4 border-b border-white/10 shadow-lg"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-container mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Left: Brand / Site Name */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-lg shadow-sm group-hover:scale-105 transition-transform">
            <span>{siteMeta.name.charAt(0) || "P"}</span>
          </div>
          <span className="font-heading font-bold text-lg md:text-xl text-white tracking-tight">
            {siteMeta.name}
          </span>
        </a>

        {/* Center: Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Socials & Primary CTA */}
        <div className="hidden lg:flex items-center gap-5">
          <div className="flex items-center gap-3 border-r border-white/15 pr-5">
            {filteredSocials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                title={social.name}
                className="w-8 h-8 rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
              >
                <DynamicIcon name={social.icon} size={17} />
              </a>
            ))}
          </div>

          <a
            href={contact.discovery_call_link || "#contact"}
            target={contact.discovery_call_link ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-button bg-primary hover:bg-primary-hover text-white text-sm font-medium transition-all shadow-sm active:scale-95"
          >
            <span>Book Call</span>
            <ArrowUpRight size={15} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Navigation Menu"
          className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#12151D] border-b border-white/10 px-6 py-6 transition-all">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-gray-200 hover:text-white py-1 border-b border-white/5"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-6 pt-5 border-t border-white/10 flex flex-col gap-4">
            <div className="flex items-center gap-4">
              {filteredSocials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-gray-300 hover:text-white"
                >
                  <DynamicIcon name={social.icon} size={18} />
                </a>
              ))}
            </div>
            <a
              href={contact.discovery_call_link || "#contact"}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-3 rounded-button bg-primary hover:bg-primary-hover text-white text-sm font-medium transition-colors"
            >
              Book a Discovery Call
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
