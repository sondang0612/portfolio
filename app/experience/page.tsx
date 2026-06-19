import type { Metadata } from "next"
import { experiences, personalInfo } from "@/data/resume"
import AnimatedSection from "@/components/AnimatedSection"
import SectionHeader from "@/components/SectionHeader"

export const metadata: Metadata = {
  title: "Experience",
  description: `${personalInfo.name}'s professional work experience as a ${personalInfo.title}.`,
}

export default function ExperiencePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <AnimatedSection>
        <SectionHeader
          title="Experience"
          subtitle="My professional journey building web and mobile applications."
        />
      </AnimatedSection>

      <div className="relative">
        {/* Vertical timeline line */}
        <div className="absolute left-0 sm:left-[7.5rem] top-0 bottom-0 w-px bg-zinc-200 dark:bg-zinc-800" />

        <div className="space-y-12">
          {experiences.map((exp, i) => (
            <AnimatedSection key={exp.id} delay={i * 0.08}>
              <div className="relative flex flex-col sm:flex-row gap-0 sm:gap-8 pl-6 sm:pl-0">
                {/* Period label – desktop */}
                <div className="hidden sm:block w-28 flex-shrink-0 pt-0.5 text-right">
                  <span className="text-xs text-zinc-400 dark:text-zinc-600 font-medium leading-5">
                    {exp.period}
                  </span>
                </div>

                {/* Timeline dot */}
                <div className="absolute left-[-3.5px] sm:left-[7.375rem] top-1.5 h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-700 ring-2 ring-white dark:ring-zinc-950" />

                {/* Content */}
                <div className="flex-1 sm:pl-8">
                  {/* Period label – mobile */}
                  <span className="sm:hidden block text-xs text-zinc-400 dark:text-zinc-600 font-medium mb-1">
                    {exp.period}
                  </span>

                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 mb-1">
                    <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
                      {exp.position}
                    </h3>
                    <span className="text-sm text-zinc-500 dark:text-zinc-400">
                      @ {exp.company}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 dark:text-zinc-600 mb-4">
                    {exp.location}
                  </p>

                  {/* Responsibilities */}
                  <ul className="space-y-1.5 mb-4">
                    {exp.responsibilities.map((r) => (
                      <li
                        key={r}
                        className="flex items-start gap-2.5 text-sm text-zinc-600 dark:text-zinc-400"
                      >
                        <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" />
                        {r}
                      </li>
                    ))}
                  </ul>

                  {/* Achievements */}
                  {exp.achievements.length > 0 && (
                    <div className="mb-4 p-3.5 rounded-lg bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-100 dark:border-zinc-800">
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-600 mb-2">
                        Key Achievements
                      </p>
                      <ul className="space-y-1.5">
                        {exp.achievements.map((a) => (
                          <li
                            key={a}
                            className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                          >
                            <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-emerald-500" />
                            {a}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded text-xs font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  )
}
