"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import MobileMenu from "./MobileMenu"

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/contact", label: "Contact" },
]

export default function Navbar() {
  const pathname = usePathname()

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-16 border-b border-zinc-200/80 dark:border-zinc-800/80 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        <Link
          href="/"
          className="text-sm font-semibold text-zinc-900 dark:text-white hover:opacity-70 transition-opacity"
        >
          Dang Hoang Son
        </Link>

        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative px-3 py-2 text-sm inline-flex flex-col items-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500 rounded ${
                    isActive
                      ? "text-zinc-900 dark:text-white font-medium"
                      : "text-zinc-500 dark:text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300"
                  }`}
                >
                  {link.label}
                  {/* Animated underline */}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-1 left-3 right-3 h-px bg-zinc-900 dark:bg-white transition-transform duration-300 ease-out origin-center ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              </li>
            )
          })}
        </ul>

        <MobileMenu navLinks={navLinks} />
      </nav>
    </header>
  )
}
