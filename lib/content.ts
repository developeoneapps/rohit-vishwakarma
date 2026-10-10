import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface SiteMeta {
  name: string;
  title: string;
}

export interface HeroData {
  profile_image: string;
  headline: string;
  description: string;
  cta_primary_label: string;
  cta_secondary_label: string;
  cta_tertiary_label?: string;
}

export interface ContactData {
  email: string;
  discovery_call_link: string;
  resume_link: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface SectionTitles {
  connect: string;
  stats: string;
  philosophy: string;
  tech_stack: string;
  timeline: string;
  industries: string;
  projects: string;
  process: string;
  faq: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface PhilosophyData {
  subtitle?: string;
  paragraphs: string[];
}

export interface SkillItem {
  name: string;
  icon: string;
}

export interface TechStackCategory {
  category: string;
  skills: SkillItem[];
}

export interface TimelineItem {
  time: string;
  title: string;
  description: string;
}

export interface IndustryItem {
  image: string;
  name: string;
  description: string;
}

export interface ProjectTag {
  name: string;
  icon: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  preview_image: string;
  is_featured?: boolean;
  tags: ProjectTag[];
  timeline: string;
  pitch: string;
  result?: string;
  link: string;
}

export interface ProcessItem {
  step_number: string;
  title: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FooterData {
  heading: string;
  cta_primary_label: string;
  cta_secondary_label: string;
}

export interface PortfolioData {
  site_meta: SiteMeta;
  hero: HeroData;
  contact: ContactData;
  socials: SocialLink[];
  section_titles: SectionTitles;
  stats: StatItem[];
  philosophy: PhilosophyData;
  tech_stack: TechStackCategory[];
  timeline: TimelineItem[];
  industries: IndustryItem[];
  projects: ProjectItem[];
  process: ProcessItem[];
  faq: FAQItem[];
  footer: FooterData;
}

export function getPortfolioData(): PortfolioData {
  const filePath = path.join(process.cwd(), "pagecontent.md");
  const fileContents = fs.readFileSync(filePath, "utf8");
  const { data } = matter(fileContents);

  return data as PortfolioData;
}
