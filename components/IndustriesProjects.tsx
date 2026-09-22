"use client";

import React, { useState } from "react";
import { IndustryItem, ProjectItem } from "@/lib/content";
import DynamicIcon from "./DynamicIcon";
import { ArrowUpRight, ExternalLink, Sparkles, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

interface IndustriesProjectsProps {
  industriesTitle: string;
  projectsTitle: string;
  industries: IndustryItem[];
  projects: ProjectItem[];
}

export const IndustriesProjects: React.FC<IndustriesProjectsProps> = ({
  industriesTitle,
  projectsTitle,
  industries,
  projects,
}) => {
  return (
    <section id="projects" className="bg-white py-20 md:py-28 lg:py-32">
      <div className="max-w-container mx-auto px-6 sm:px-8 lg:px-12">
        {/* ========================================================================= */}
        {/* Part 1: Industries Grid (4-column) */}
        {/* ========================================================================= */}
        <div className="mb-24 md:mb-32">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Domain Experience
              </span>
              <h2 className="mt-2 font-heading font-extrabold text-3xl sm:text-4xl text-ink tracking-tight">
                {industriesTitle}
              </h2>
            </div>
            <p className="mt-3 sm:mt-0 text-sm sm:text-base text-muted max-w-md">
              Specialized domain architecture designed for performance, compliance, and scale.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry, idx) => {
              // Map icon name
              const nameLower = industry.name.toLowerCase();
              const iconKey = nameLower.includes("commerce")
                ? "ecommerce"
                : nameLower.includes("health")
                ? "health"
                : nameLower.includes("pos") || nameLower.includes("accounting")
                ? "pos"
                : nameLower.includes("video") || nameLower.includes("streaming") || nameLower.includes("entertainment")
                ? "video"
                : "ecommerce";

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.08,
                    ease: [0.21, 0.47, 0.32, 0.98],
                  }}
                  className="p-6 rounded-card bg-gray-50/70 hover:bg-gray-50 border border-border-divider/70 transition-all group flex flex-col justify-between"
                >
                  <div>
                    {/* Icon Tile */}
                    <div className="w-12 h-12 rounded-tile bg-[#E6F2FF] text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors mb-5">
                      <DynamicIcon name={iconKey} size={22} />
                    </div>

                    <h3 className="font-heading font-bold text-lg text-ink group-hover:text-primary transition-colors">
                      {industry.name}
                    </h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed">
                      {industry.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* Part 2: Projects Grid (2-column, inspired by Capture.png) */}
        {/* ========================================================================= */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              Featured Case Studies
            </span>
            <h2 className="mt-2 font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-ink tracking-tight">
              {projectsTitle}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-muted">
              Live production platforms and native mobile apps engineered with precision and speed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
            {projects
              .filter((p) => !p.title.startsWith("[") && !p.title.includes("Insert"))
              .map((project, idx) => (
                <ProjectCard key={`${project.id || "project"}-${idx}`} project={project} index={idx} />
              ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ProjectCard: React.FC<{ project: ProjectItem; index: number }> = ({ project, index }) => {
  const [imgErr, setImgErr] = useState(false);
  const isPhotofav = project.id === "photofav" || project.title.toLowerCase().includes("photofav");

  const displayLink =
    project.link && !project.link.includes("[") && !project.link.includes("example.com")
      ? project.link
      : "#";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className="flex flex-col group"
    >
      {/* Thumbnail Panel: Flat neutral-gray panel with uncropped preview image inset */}
      <div className="w-full aspect-[16/10] sm:aspect-[16/9.5] rounded-card bg-[#F4F5F7] p-3 sm:p-4 flex items-center justify-center overflow-hidden relative border border-gray-200/70 shadow-xs">
        {/* Real image if valid; otherwise custom high-fidelity interactive mockups */}
        {!imgErr && project.preview_image && !project.preview_image.includes("example.com") ? (
          <img
            src={project.preview_image}
            alt={project.title}
            onError={() => setImgErr(true)}
            className="w-full h-full object-contain rounded-lg transition-transform duration-500 group-hover:scale-[1.02]"
          />
        ) : isPhotofav ? (
          /* High-Fidelity Photofav Platform Dashboard Mockup */
          <div className="w-full h-full rounded-xl bg-white p-5 border border-gray-200/80 shadow-sm flex flex-col justify-between overflow-hidden group-hover:scale-[1.01] transition-transform">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <span className="ml-2 text-xs font-mono text-gray-500">photofav.in</span>
              </div>
              <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                Live on VPS
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 my-auto">
              <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-[10px] uppercase font-bold text-gray-400">Architecture</span>
                <p className="text-xs font-bold text-ink mt-0.5">Next.js + Node APIs</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-[10px] uppercase font-bold text-gray-400">Database</span>
                <p className="text-xs font-bold text-ink mt-0.5">PostgreSQL Cloud</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-[10px] uppercase font-bold text-gray-400">Build Speed</span>
                <p className="text-xs font-bold text-primary mt-0.5">14-Day Sprint</p>
              </div>
            </div>

            <div className="bg-[#E6F2FF]/60 rounded-lg p-3 flex items-center justify-between border border-primary/20">
              <span className="text-xs font-medium text-ink">
                Full-Stack Photography SaaS Platform
              </span>
              <span className="text-xs font-semibold text-primary">100% Uptime</span>
            </div>
          </div>
        ) : (
          /* High-Fidelity Mobile Application Architecture Mockup (Identical layout to Web Project) */
          <div className="w-full h-full rounded-xl bg-white p-5 border border-gray-200/80 shadow-sm flex flex-col justify-between overflow-hidden group-hover:scale-[1.01] transition-transform">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <span className="ml-2 text-xs font-mono text-gray-500">
                  rapidpos.app
                </span>
              </div>
              <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                Google Play Verified
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 my-auto">
              <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-[10px] uppercase font-bold text-gray-400">Core Stack</span>
                <p className="text-xs font-bold text-ink mt-0.5">Kotlin + Native</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-[10px] uppercase font-bold text-gray-400">Architecture</span>
                <p className="text-xs font-bold text-ink mt-0.5">Cloud POS + Offline</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-[10px] uppercase font-bold text-gray-400">Target</span>
                <p className="text-xs font-bold text-primary mt-0.5">Android Store</p>
              </div>
            </div>

            <div className="bg-[#E6F2FF]/60 rounded-lg p-3 flex items-center justify-between border border-primary/20">
              <span className="text-xs font-medium text-ink">
                High-Performance Point of Sale Engine
              </span>
              <span className="text-xs font-semibold text-primary">Live on Play Store</span>
            </div>
          </div>
        )}
      </div>

      {/* Content Below Thumbnail */}
      <div className="mt-6 flex flex-col flex-1">
        {/* Tags & Timeline Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          {project.tags && project.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, tagIdx) => (
                <span
                  key={tagIdx}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-ink"
                >
                  <DynamicIcon name={tag.icon} size={14} />
                  <span>{tag.name}</span>
                </span>
              ))}
            </div>
          )}
          {project.timeline && project.timeline.toLowerCase() !== "production release" && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#E6F2FF] text-primary border border-primary/20">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span>{project.timeline}</span>
            </span>
          )}
        </div>

        {/* Project Title */}
        <h3 className="font-heading font-bold text-2xl text-ink group-hover:text-primary transition-colors">
          {project.title}
        </h3>

        {/* Pitch */}
        <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed flex-1">
          {project.pitch}
        </p>

        {/* Result if present */}
        {project.result && !project.result.includes("[") && (
          <div className="mt-3.5 p-3 rounded-lg bg-emerald-50/80 border border-emerald-200/60 text-xs sm:text-sm text-emerald-800 font-medium">
            <span className="font-bold">Live Impact:</span> {project.result}
          </div>
        )}

        {/* Color Primary Text Link */}
        <div className="mt-5 pt-4 border-t border-border-divider">
          <a
            href={displayLink}
            target={displayLink.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-hover font-semibold text-sm transition-colors group-hover:underline"
          >
            <span>
              {displayLink.includes("play.google.com")
                ? "View on Google Play"
                : displayLink.includes("photofav")
                ? "Visit photofav.in"
                : "View Project"}
            </span>
            <ExternalLink size={15} />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default IndustriesProjects;
