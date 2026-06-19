import type { Metadata } from "next"
import { aboutSummary, skillGroups, personalInfo } from "@/data/resume"
import AnimatedSection from "@/components/AnimatedSection"
import SkillBadge from "@/components/SkillBadge"
import SectionHeader from "@/components/SectionHeader"

export const metadata: Metadata = {
  title: "About",
  description: `Learn more about ${personalInfo.name}, a ${personalInfo.title} with 4+ years of experience.`,
}

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <AnimatedSection>
        <SectionHeader
          title="About Me"
          subtitle="Passionate about building scalable web applications and exploring new technologies."
        />
      </AnimatedSection>

      <AnimatedSection delay={0.1}>
        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed mb-16">
          {aboutSummary}
        </p>
      </AnimatedSection>

      <AnimatedSection delay={0.2}>
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-white mb-8">
          Skills &amp; Technologies
        </h2>
        <div className="space-y-8">
          {skillGroups.map((group) => (
            <div key={group.category}>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-600 mb-3">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <SkillBadge key={skill} skill={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </div>
  )
}
