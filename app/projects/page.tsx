import type { Metadata } from "next";
import { projects, personalInfo } from "@/data/resume";
import AnimatedSection from "@/components/AnimatedSection";
import ProjectCard from "@/components/ProjectCard";
import SectionHeader from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Projects",
  description: `Selected projects built by ${personalInfo.name}, a ${personalInfo.title}.`,
};

export default function ProjectsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <AnimatedSection>
        <SectionHeader
          title="Projects"
          subtitle="A selection of products and applications I've designed and built."
        />
      </AnimatedSection>

      <div className="grid sm:grid-cols-3 gap-5">
        {projects.map((project, i) => (
          <AnimatedSection key={project.id} delay={i * 0.08}>
            <ProjectCard project={project} />
          </AnimatedSection>
        ))}
      </div>
    </div>
  );
}
