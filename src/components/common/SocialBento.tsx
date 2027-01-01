import { Linkedin, Github, Figma, Mail } from "lucide-react";
import LeetCodeIcon from "./LeetCodeIcon";

const socialItems = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/pandyashweta/",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/Pandyashweta",
    icon: Github,
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/pandyashweta/",
    icon: LeetCodeIcon,
  },
  {
    label: "Figma",
    href: "https://www.figma.com/@pandyashweta",
    icon: Figma,
  },
];

interface SocialBentoProps {
  layout?: "stack" | "grid";
}

export default function SocialBento({ layout = "stack" }: SocialBentoProps) {
  return (
    <div className="flex flex-col gap-3 w-full">
      <div
        className={
          layout === "grid"
            ? "grid grid-cols-1 sm:grid-cols-2 gap-3"
            : "flex flex-col gap-3"
        }
      >
        {socialItems.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-xl bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] border border-transparent hover:border-[var(--border-color)] px-5 py-3.5 text-[15px] font-normal text-[var(--text-primary)] transition-all duration-200"
            >
              <span>{item.label}</span>
              <Icon className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors" />
            </a>
          );
        })}
      </div>

      <a
        href="mailto:pandyashweta.in@gmail.com"
        className="group flex items-center justify-between rounded-xl bg-[var(--text-primary)] text-[var(--bg-primary)] px-5 py-3.5 text-[15px] font-medium hover:opacity-90 transition-opacity"
      >
        <span>Contact Me</span>
        <Mail className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
      </a>
    </div>
  );
}
