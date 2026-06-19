interface Props {
  skill: string
}

export default function SkillBadge({ skill }: Props) {
  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors cursor-default">
      {skill}
    </span>
  )
}
