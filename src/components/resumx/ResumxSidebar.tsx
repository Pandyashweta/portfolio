import { Link } from "react-router-dom";
import { Mail, Linkedin, Github, FileText, Sparkles } from "lucide-react";
import AnimatedEyes from "../common/AnimatedEyes";
import LeetCodeIcon from "../common/LeetCodeIcon";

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

export default function ResumxSidebar() {
  return (
    <aside
      aria-label="Profile sidebar"
      className="w-full max-w-[540px] mx-auto px-4 py-10 sm:px-6 min-[1200px]:fixed min-[1200px]:top-0 min-[1200px]:left-0 min-[1200px]:w-[420px] min-[1200px]:max-w-[420px] min-[1200px]:h-screen min-[1200px]:p-0 min-[1200px]:z-20"
    >
      <div className="flex flex-col min-[1200px]:h-full min-[1200px]:overflow-y-auto min-[1200px]:px-10 min-[1200px]:py-10">
        <div className="flex flex-col gap-6 min-[1200px]:my-auto">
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

        {/* CONTACT (Quick sidebar list - excludes Phone & Website per user) */}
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
            <a
              href="https://leetcode.com/u/pandyashweta/"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 text-[14px] min-[1200px]:text-[15px] leading-[1.5] text-[var(--text-primary)] hover:text-[var(--text-secondary)] transition-colors duration-300"
            >
              <LeetCodeIcon
                className="w-5 h-5 shrink-0 text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors duration-300"
                strokeWidth={1.6}
              />
              <span className="truncate">leetcode.com/u/pandyashweta</span>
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
            <Link
              to="/creative"
              className="group flex items-center gap-3 text-[14px] min-[1200px]:text-[15px] leading-[1.5] text-[var(--text-primary)] hover:text-[var(--text-secondary)] transition-colors duration-300"
            >
              <Sparkles
                className="w-5 h-5 shrink-0 text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors duration-300"
                strokeWidth={1.6}
              />
              <span className="truncate">Creative</span>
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
      </div>
    </aside>
  );
}
