import { getPortfolioData } from "@/lib/content";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import PhilosophyTimeline from "@/components/PhilosophyTimeline";
import TechStack from "@/components/TechStack";
import IndustriesProjects from "@/components/IndustriesProjects";
import Process from "@/components/Process";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function HomePage() {
  const data = getPortfolioData();

  return (
    <main className="min-h-screen bg-white">
      {/* 2.1 Navbar */}
      <Navbar
        siteMeta={data.site_meta}
        socials={data.socials}
        contact={data.contact}
      />

      {/* 2.2 Hero */}
      <Hero
        siteMeta={data.site_meta}
        hero={data.hero}
        contact={data.contact}
      />

      {/* 2.3 Stats Strip */}
      <Stats stats={data.stats} />

      {/* 2.4 Philosophy & Timeline */}
      <PhilosophyTimeline
        philosophyTitle={data.section_titles?.philosophy || "Philosophy"}
        timelineTitle={data.section_titles?.timeline || "Timeline"}
        philosophy={data.philosophy}
        timeline={data.timeline}
        contact={data.contact}
      />

      {/* 2.5 Tech Stack */}
      <TechStack
        title={data.section_titles?.tech_stack || "Technology Stack"}
        techStack={data.tech_stack}
      />

      {/* 2.6 Industries & Projects */}
      <IndustriesProjects
        industriesTitle={data.section_titles?.industries || "Industries"}
        projectsTitle={data.section_titles?.projects || "Selected Projects"}
        industries={data.industries}
        projects={data.projects}
      />

      {/* 2.7 Process */}
      <Process
        title={data.section_titles?.process || "Process"}
        process={data.process}
      />

      {/* 2.8 FAQ */}
      <FAQ
        title={data.section_titles?.faq || "FAQ"}
        faq={data.faq}
      />

      {/* 2.9 Footer */}
      <Footer
        footer={data.footer}
        contact={data.contact}
        socials={data.socials}
        siteMeta={data.site_meta}
      />
    </main>
  );
}
