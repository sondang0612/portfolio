import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { experiences } from "@/data/resume"

const preview = experiences.slice(0, 2)

export default function ExperiencePreview() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      {/* Header row */}
      <div className="flex items-baseline justify-between mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
          Experience
        </h2>
        <Link
          href="/experience"
          className="group inline-flex items-center gap-1 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
        >
          View all
          <ArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      </div>

      <div className="space-y-8">
        {preview.map((exp) => (
          <div
            key={exp.id}
            className="flex flex-col sm:flex-row gap-3 sm:gap-8 pb-8 last:pb-0 border-b last:border-0 border-zinc-100 dark:border-zinc-900"
          >
            {/* Period */}
            <div className="sm:w-28 flex-shrink-0">
              <span className="text-xs font-medium text-zinc-400 dark:text-zinc-600">
                {exp.period}
              </span>
            </div>

            {/* Content */}
            <div className="flex-1">
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 mb-1.5">
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
                  {exp.position}
                </h3>
                <span className="text-sm text-zinc-500 dark:text-zinc-400">
                  @ {exp.company}
                </span>
              </div>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-3 leading-relaxed">
                {exp.responsibilities[0]}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {exp.tech.slice(0, 5).map((t) => (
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
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <Link
          href="/experience"
          className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-zinc-200 dark:border-zinc-800 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600 hover:text-zinc-900 dark:hover:text-white transition-all duration-200"
        >
          View More
          <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  )
}
