import { Link } from "react-router-dom";
import { Mail, Linkedin, Github, FileText } from "lucide-react";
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

const CERTIFICATIONS = [
  {
    title: "CCNA Networking Essentials",
    issuer: "Udemy",
    date: "August 2024",
  },
  {
    title: "Certificate in C Programming",
    issuer: "AIICE",
    date: "September 2024",
  },
];

const CONTACT_ICON_CLASS =
  "w-9 h-9 rounded-full border border-[var(--border-color)] hover:border-[var(--border-hover)] bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-300";

export default function ResumxSidebar() {
  return (
    <aside
      aria-label="Profile sidebar"
      className="w-full max-w-[540px] mx-auto px-4 py-10 sm:px-6 min-[1200px]:fixed min-[1200px]:top-0 min-[1200px]:left-0 min-[1200px]:w-[420px] min-[1200px]:max-w-[420px] min-[1200px]:p-0 min-[1200px]:z-20"
    >
      <div className="flex flex-col gap-5 min-[1200px]:px-10 min-[1200px]:pt-10 min-[1200px]:pb-8">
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
            Multidisciplinary builder with a background in software development, web technologies,
            backend development, database management, data analysis, and UI/UX design.
          </p>
        </section>

        {/* CONTACT */}
        <section className="flex flex-col gap-2.5">
          <h2 className="text-[12px] font-normal leading-[1.4] tracking-[0.02em] uppercase text-[var(--text-secondary)]">
            Contact
          </h2>
          <div className="flex items-center gap-2.5">
            <a
              href="mailto:pandyashweta.in@gmail.com"
              aria-label="Email"
              title="pandyashweta.in@gmail.com"
              className={CONTACT_ICON_CLASS}
            >
              <Mail className="w-4 h-4" strokeWidth={1.6} />
            </a>
            <a
              href="https://www.linkedin.com/in/pandyashweta/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className={CONTACT_ICON_CLASS}
            >
              <Linkedin className="w-4 h-4" strokeWidth={1.6} />
            </a>
            <a
              href="https://github.com/Pandyashweta"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className={CONTACT_ICON_CLASS}
            >
              <Github className="w-4 h-4" strokeWidth={1.6} />
            </a>
            <Link
              to="/resume"
              aria-label="Resume"
              title="Resume"
              className={CONTACT_ICON_CLASS}
            >
              <FileText className="w-4 h-4" strokeWidth={1.6} />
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

        {/* CERTIFICATIONS */}
        <section className="flex flex-col gap-3">
          <h2 className="text-[12px] font-normal leading-[1.4] tracking-[0.02em] uppercase text-[var(--text-secondary)]">
            Certifications
          </h2>
          <ol className="flex flex-col gap-2.5">
            {CERTIFICATIONS.map((cert, index) => (
              <li
                key={cert.title}
                className="flex items-start gap-2 text-[14px] min-[1200px]:text-[15px] font-normal leading-[1.5]"
              >
                <span className="text-[var(--text-secondary)] tabular-nums shrink-0">
                  {index + 1}.
                </span>
                <div className="min-w-0">
                  <p className="text-[var(--text-primary)]">{cert.title}</p>
                  <p className="text-[13px] leading-[1.4] text-[var(--text-secondary)]">
                    {cert.issuer} ({cert.date})
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </aside>
  );
}
