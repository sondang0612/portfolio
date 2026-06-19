import type { Metadata } from "next";
import { type ComponentType } from "react";
import { Mail, Phone } from "lucide-react";
import GithubIcon from "@/components/icons/GithubIcon";
import LinkedinIcon from "@/components/icons/LinkedinIcon";
import { personalInfo } from "@/data/resume";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeader from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${personalInfo.name}, a ${personalInfo.title} based in Vietnam.`,
};

interface ContactItem {
  icon: ComponentType<{ size?: number; className?: string }>;
  label: string;
  value: string;
  href: string;
  external: boolean;
}

const contactItems: ContactItem[] = [
  {
    icon: Mail,
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    external: false,
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    value: "dang-hoang-son",
    href: personalInfo.linkedin,
    external: true,
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: "Son Dang",
    href: personalInfo.github,
    external: true,
  },
  {
    icon: Phone,
    label: "Phone",
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone.replace(/\s/g, "")}`,
    external: false,
  },
];

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <AnimatedSection>
        <SectionHeader
          title="Contact"
          subtitle="Let's work together. Reach me through any of the channels below."
        />
      </AnimatedSection>

      <div className="grid sm:grid-cols-2 gap-4 mb-12">
        {contactItems.map((item, i) => {
          const Icon = item.icon;
          return (
            <AnimatedSection key={item.label} delay={i * 0.08}>
              <a
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="group flex items-center gap-4 p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-400 dark:hover:border-zinc-600 transition-all duration-200"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-400 group-hover:bg-zinc-900 dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-zinc-900 transition-colors duration-200">
                  <Icon size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-600 mb-0.5">
                    {item.label}
                  </p>
                  <p className="text-sm font-medium text-zinc-900 dark:text-white truncate">
                    {item.value}
                  </p>
                </div>
              </a>
            </AnimatedSection>
          );
        })}
      </div>

      <AnimatedSection delay={0.32}>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-8 text-center">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white mb-3">
            Open to New Opportunities
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-md mx-auto mb-6 leading-relaxed">
            Whether you have a question, a project idea, or just want to say hi
            — my inbox is always open.
          </p>
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-sm font-medium hover:bg-zinc-700 dark:hover:bg-zinc-200 transition-colors"
          >
            <Mail size={15} />
            Send an Email
          </a>
        </div>
      </AnimatedSection>
    </div>
  );
}
