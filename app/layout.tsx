import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { personalInfo } from "@/data/resume"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: {
    template: `%s | ${personalInfo.name}`,
    default: `${personalInfo.name} – ${personalInfo.title}`,
  },
  description: personalInfo.summary,
  keywords: [
    "Fullstack Developer",
    "React",
    "Next.js",
    "NestJS",
    "TypeScript",
    "Node.js",
    "Vietnam",
    "Software Engineer",
  ],
  authors: [{ name: personalInfo.name }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: `${personalInfo.name} – ${personalInfo.title}`,
    description: personalInfo.summary,
    siteName: personalInfo.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${personalInfo.name} – ${personalInfo.title}`,
    description: personalInfo.summary,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 antialiased">
        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
