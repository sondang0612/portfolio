import Hero from "@/components/Hero";
import ProjectsPreview from "@/components/home/ProjectsPreview";
import { personalInfo } from "@/data/resume";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `${personalInfo.name} – ${personalInfo.title}`,
  description: personalInfo.summary,
};

const divider = "border-t border-zinc-100 dark:border-zinc-900";

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className={divider}>
        <ProjectsPreview />
      </div>
    </>
  );
}
