import type { Metadata } from "next"
import { skillGroups, personalInfo } from "@/data/resume"
import AnimatedSection from "@/components/AnimatedSection"
import SkillBadge from "@/components/SkillBadge"
import SectionHeader from "@/components/SectionHeader"

export const metadata: Metadata = {
  title: "Skills",
  description: `Technical skills and technologies used by ${personalInfo.name}.`,
}

export default function SkillsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <AnimatedSection>
        <SectionHeader
          title="Skills"
          subtitle="Technologies and tools I work with across the full stack."
        />
      </AnimatedSection>

      <div className="grid sm:grid-cols-2 gap-4">
        {skillGroups.map((group, i) => (
          <AnimatedSection key={group.category} delay={i * 0.08}>
            <div className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 h-full">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-600 mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <SkillBadge key={skill} skill={skill} />
                ))}
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  )
}
