import { ExternalLink, ArrowUpRight } from "lucide-react"
import GithubIcon from "@/components/icons/GithubIcon"
import { Project } from "@/data/resume"

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex flex-col h-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 hover:border-zinc-400 dark:hover:border-zinc-600 transition-all duration-200">
      {/* Arrow indicator */}
      <div className="absolute top-5 right-5 text-zinc-300 dark:text-zinc-700 group-hover:text-zinc-600 dark:group-hover:text-zinc-400 transition-colors">
        <ArrowUpRight size={18} />
      </div>

      {/* Name */}
      <h3 className="text-base font-semibold text-zinc-900 dark:text-white mb-2 pr-7">
        {project.name}
      </h3>

      {/* Description */}
      <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed mb-4 flex-1">
        {project.description}
      </p>

      {/* Highlights */}
      <ul className="mb-4 space-y-1.5">
        {project.highlights.map((h) => (
          <li key={h} className="flex items-start gap-2 text-xs text-zinc-500 dark:text-zinc-500">
            <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" />
            {h}
          </li>
        ))}
      </ul>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.tech.map((t) => (
          <span
            key={t}
            className="px-2 py-0.5 rounded text-xs font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Links */}
      {(project.github || project.live) && (
        <div className="flex items-center gap-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              <GithubIcon size={13} />
              Source
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              <ExternalLink size={13} />
              Live Demo
            </a>
          )}
        </div>
      )}
    </article>
  )
}
