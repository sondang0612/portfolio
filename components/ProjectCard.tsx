import Image from "next/image"
import { ExternalLink, ArrowUpRight } from "lucide-react"
import GithubIcon from "@/components/icons/GithubIcon"
import { Project } from "@/data/resume"

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex flex-col h-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden hover:border-zinc-400 dark:hover:border-zinc-600 transition-all duration-200">

      {/* Image */}
      <div className="relative overflow-hidden">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.name}
            width={1200}
            height={675}
            className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
          />
        ) : (
          <div className="h-44 bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-700 transition-all duration-500 group-hover:from-zinc-200 group-hover:to-zinc-300 dark:group-hover:from-zinc-750 dark:group-hover:to-zinc-650" />
        )}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-base font-semibold text-zinc-900 dark:text-white leading-snug">
            {project.name}
          </h3>
          <ArrowUpRight
            size={16}
            className="flex-shrink-0 mt-0.5 text-zinc-300 dark:text-zinc-700 group-hover:text-zinc-600 dark:group-hover:text-zinc-400 transition-colors"
          />
        </div>

        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed mb-4 flex-1 line-clamp-3">
          {project.description}
        </p>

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
      </div>
    </article>
  )
}
