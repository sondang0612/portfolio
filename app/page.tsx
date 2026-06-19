import type { Metadata } from "next"
import Hero from "@/components/Hero"
import { personalInfo } from "@/data/resume"

export const metadata: Metadata = {
  title: `${personalInfo.name} – ${personalInfo.title}`,
  description: personalInfo.summary,
}

export default function HomePage() {
  return <Hero />
}
