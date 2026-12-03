import { Link } from "react-router-dom";
import { Mail, Linkedin, Github, Figma, FileText } from "lucide-react";
import AnimatedEyes from "../common/AnimatedEyes";

const TECHNICAL_SKILLS = [
  "JavaScript",
  "TypeScript",
  "Python",
  "Java (Beginner)",
  "HTML5",
  "React.js",
  "Node.js",
  "CSS3",
  "Git",
  "GitHub",
  "Vercel",
  "SQL",
];

export const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/pandyashweta/",
    display: "/in/pandyashweta",
    icon: Linkedin,
    external: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/Pandyashweta",
    display: "/Pandyashweta",
    icon: Github,
    external: true,
  },
  {
    label: "Figma",
    href: "https://www.figma.com/@pandyashweta",
    display: "/@pandyashweta",
    icon: Figma,
    external: true,
  },
  {
    label: "Email",
    href: "mailto:pandyashweta.in@gmail.com",
    display: "pandyashweta.in@gmail.com",
    icon: Mail,
    external: false,
  },
];

export function ResumxSocialRow({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-between gap-4 ${className}`}>
      {SOCIAL_LINKS.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.label}
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noreferrer" : undefined}
            aria-label={item.label}
            title={item.label}
            className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-300 p-1"
          >
            <Icon className="w-[22px] h-[22px]" strokeWidth={1.75} />
          </a>
        );
      })}
    </div>
  );
}

export default function ResumxSidebar() {
  return (
    <aside
      aria-label="Profile sidebar"
      className="w-full max-w-[540px] mx-auto px-4 py-10 sm:px-6 min-[1200px]:fixed min-[1200px]:top-0 min-[1200px]:left-0 min-[1200px]:w-[420px] min-[1200px]:max-w-[420px] min-[1200px]:h-screen min-[1200px]:p-0 min-[1200px]:z-20"
    >
      <div className="flex flex-col gap-6 min-[1200px]:h-full min-[1200px]:overflow-y-auto min-[1200px]:px-10 min-[1200px]:pt-10 min-[1200px]:pb-[120px]">
        {/* Profile Header */}
        <div className="flex flex-col gap-3">
          <div className="w-[72px] h-[72px] rounded-full bg-[var(--bg-card)] border border-[var(--border-color)] flex items-center justify-center overflow-hidden p-2.5 shrink-0">
            <AnimatedEyes className="w-full" />
          </div>

          <div>
            <h1 className="text-[20px] min-[1200px]:text-[24px] font-medium leading-[1.4] tracking-[0.01em] text-[var(--text-primary)]">
              Shweta Pandya
            </h1>
            <p className="text-[14px] leading-[1.4] text-[var(--text-secondary)] mt-0.5">
              technical • business • analyst
            </p>
          </div>
        </div>

        {/* ABOUT */}
        <section className="flex flex-col gap-3">
          <h2 className="text-[12px] font-normal leading-[1.4] tracking-[0.02em] uppercase text-[var(--text-secondary)]">
            About
          </h2>
          <p className="text-[14px] min-[1200px]:text-[15px] font-normal leading-[1.5] text-[var(--text-primary)]">
            Multidisciplinary builder with experience in web development, business operations, data
            analysis, UI/UX design, and backend technologies.
          </p>
        </section>

        {/* CONTACT (Quick sidebar list — excludes Phone & Website per user) */}
        <section className="flex flex-col gap-3">
          <h2 className="text-[12px] font-normal leading-[1.4] tracking-[0.02em] uppercase text-[var(--text-secondary)]">
            Contact
          </h2>
          <div className="flex flex-col gap-2">
            <a
              href="mailto:pandyashweta.in@gmail.com"
              className="group flex items-center gap-3 text-[14px] min-[1200px]:text-[15px] leading-[1.5] text-[var(--text-primary)] hover:text-[var(--text-secondary)] transition-colors duration-300"
            >
              <Mail
                className="w-5 h-5 shrink-0 text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors duration-300"
                strokeWidth={1.6}
              />
              <span className="truncate">pandyashweta.in@gmail.com</span>
            </a>
            <a
              href="https://www.linkedin.com/in/pandyashweta/"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 text-[14px] min-[1200px]:text-[15px] leading-[1.5] text-[var(--text-primary)] hover:text-[var(--text-secondary)] transition-colors duration-300"
            >
              <Linkedin
                className="w-5 h-5 shrink-0 text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors duration-300"
                strokeWidth={1.6}
              />
              <span className="truncate">linkedin.com/in/pandyashweta</span>
            </a>
            <a
              href="https://github.com/Pandyashweta"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 text-[14px] min-[1200px]:text-[15px] leading-[1.5] text-[var(--text-primary)] hover:text-[var(--text-secondary)] transition-colors duration-300"
            >
              <Github
                className="w-5 h-5 shrink-0 text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors duration-300"
                strokeWidth={1.6}
              />
              <span className="truncate">github.com/Pandyashweta</span>
            </a>
            <Link
              to="/resume"
              className="group flex items-center gap-3 text-[14px] min-[1200px]:text-[15px] leading-[1.5] text-[var(--text-primary)] hover:text-[var(--text-secondary)] transition-colors duration-300"
            >
              <FileText
                className="w-5 h-5 shrink-0 text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors duration-300"
                strokeWidth={1.6}
              />
              <span className="truncate">Resume</span>
            </Link>
          </div>
        </section>

        {/* SKILLS */}
        <section className="flex flex-col gap-3">
          <h2 className="text-[12px] font-normal leading-[1.4] tracking-[0.02em] uppercase text-[var(--text-secondary)]">
            Skills
          </h2>
          <div className="flex flex-wrap gap-[6px]">
            {TECHNICAL_SKILLS.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center rounded-full border border-[var(--border-color)] px-[10px] py-[4px] text-[14px] min-[1200px]:text-[15px] font-normal leading-[1.5] text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)]"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      </div>

      {/* Pinned Bottom Social Icons Bar (Desktop >= 1200px) */}
      <div
        className="hidden min-[1200px]:block absolute bottom-0 left-0 w-full px-10 pb-10 pt-12 pointer-events-none"
        style={{
          background: "linear-gradient(180deg, transparent 0%, var(--bg-primary) 42%)",
        }}
      >
        <ResumxSocialRow className="pointer-events-auto" />
      </div>
    </aside>
  );
}
