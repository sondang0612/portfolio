<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

---

# Portfolio Project — Agent Memory

## Stack

- **Next.js 16.2.9** (App Router, Turbopack, SSG)
- **React 19.2.4**
- **TypeScript 5** (strict mode, `@/*` path alias)
- **TailwindCSS 4** (`@import "tailwindcss"`, `@tailwindcss/postcss`)
- **Framer Motion** (client components only)
- **Lucide React** (NOTE: `Github` and `Linkedin` icons do NOT exist in this version — use custom SVG icons from `components/icons/`)
- **Geist Sans + Geist Mono** (via `next/font/google`)

## Key Conventions

- Default to **Server Components**; add `"use client"` only for interactive/animated components
- Dark mode via CSS `@media (prefers-color-scheme: dark)` — NO class-based toggle, NO `next-themes`
- Framer Motion `ease` must be a string (`"easeOut"`, `"easeIn"`, etc.), NOT a cubic-bezier number array
- All resume data lives in `data/resume.ts` — no DB, no CMS, no API calls
- `@/*` maps to project root (e.g., `@/data/resume`, `@/components/Navbar`)

## Project Structure

```
app/
  layout.tsx              Root layout — Navbar + Footer + metadata
  page.tsx                Home (renders <Hero />)
  globals.css             TailwindCSS v4 import + CSS variables + dark mode
  sitemap.ts              Static sitemap (baseUrl: https://danghoangs.vercel.app)
  robots.ts               robots.txt
  about/page.tsx          Professional summary + skills by category
  contact/page.tsx        Contact links (email, LinkedIn, GitHub, phone)
  experience/page.tsx     Timeline of 4 jobs
  projects/page.tsx       2-column grid of 4 project cards
  skills/page.tsx         Skill badges grouped by category (6 groups)

components/
  Navbar.tsx              Fixed header with desktop links + <MobileMenu />
  MobileMenu.tsx          'use client' hamburger menu
  Footer.tsx              Social icons + nav links + copyright
  Hero.tsx                'use client' hero section with Framer Motion animations
  AnimatedSection.tsx     'use client' scroll-triggered whileInView wrapper
  SectionHeader.tsx       Page title + subtitle
  SkillBadge.tsx          Skill pill badge
  ProjectCard.tsx         Project card with tech stack + highlights
  icons/
    GithubIcon.tsx        Custom GitHub SVG (lucide-react has no Github icon)
    LinkedinIcon.tsx      Custom LinkedIn SVG (lucide-react has no Linkedin icon)

data/
  resume.ts               All portfolio content (personalInfo, experiences, projects, skillGroups)
```

## Resume Data (`data/resume.ts`)

| Export | Type | Description |
|---|---|---|
| `personalInfo` | object | name, title, summary, email, linkedin, github, phone, resumeUrl |
| `aboutSummary` | string | Long-form paragraph for /about |
| `experiences` | `Experience[]` | 4 companies: AiOdds, Zigvy, Double Fish, MUHA Technology |
| `projects` | `Project[]` | 4 projects: SponSports, HRFORTE, Double Fish, MUHA |
| `skillGroups` | `SkillGroup[]` | 6 groups: Frontend, Backend, Database, Cloud, DevOps, AI Agents |

## Routes

| Route | Status | Notes |
|---|---|---|
| `/` | ✅ Static | Hero with animated fade-up |
| `/about` | ✅ Static | Summary + skill groups |
| `/experience` | ✅ Static | Vertical timeline |
| `/projects` | ✅ Static | 2-col card grid |
| `/skills` | ✅ Static | 2-col badge grid |
| `/contact` | ✅ Static | 4 contact cards + CTA |
| `/sitemap.xml` | ✅ Static | Auto-generated |
| `/robots.txt` | ✅ Static | Auto-generated |

## TODO / Suggested Improvements

- [ ] Add active link highlighting in Navbar (requires `usePathname` → client wrapper)
- [ ] Add resume PDF to `public/resume.pdf`
- [ ] Update `personalInfo.linkedin`, `personalInfo.github`, `personalInfo.phone` with real values
- [ ] Update `sitemap.ts` baseUrl with production domain
- [ ] Add OG image (`app/opengraph-image.tsx`)
- [ ] Consider adding a `not-found.tsx` 404 page
- [ ] Add page transitions between routes
- [ ] Add more detailed project descriptions or link to real live demos
