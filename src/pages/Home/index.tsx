import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import ResumxSidebar, {
  ResumxSocialRow,
  SOCIAL_LINKS,
} from "../../components/resumx/ResumxSidebar";
import ResumxProjectsCarousel from "../../components/resumx/ResumxProjectsCarousel";
import ThemeToggle from "../../components/common/ThemeToggle";
import { allProjects } from "../../data/projects";

const CONTACT_ROWS = [
  ...SOCIAL_LINKS.map((item) => ({
    label: item.label,
    value: item.display,
    href: item.href,
    external: item.external,
  })),
];

export default function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    document.title = "pandyashweta";
  }, []);

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      const targetId = id === "about" ? "intro" : id;
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [hash]);

  return (
    <div className="min-h-screen w-full min-[1200px]:pl-[420px]">
      {/* Top-Right Corner Color Toggle */}
      <div className="fixed top-6 right-6 z-40">
        <ThemeToggle />
      </div>

      {/* Fixed Left Sidebar (Desktop) / Top Profile Block (Tablet & Mobile) */}
      <ResumxSidebar />

      {/* Right Main Column */}
      <main
        id="main-content"
        className="w-full flex flex-col gap-10 px-4 pb-12 sm:px-6 min-[1200px]:px-12 min-[1200px]:pt-10 min-[1200px]:pb-10"
      >
        {/* INTRO */}
        <section
          id="intro"
          className="w-full max-w-[540px] min-[1200px]:max-w-[760px] mx-auto flex flex-col gap-3 scroll-mt-10"
        >
          <h2 className="text-[12px] font-normal leading-[1.4] tracking-[0.02em] uppercase text-[var(--text-secondary)]">
            Intro
          </h2>
          <div className="flex flex-col gap-5 text-[14px] min-[1200px]:text-[15px] font-normal leading-[1.5] text-[var(--text-primary)]">
            <p>
              Hi, I&apos;m Shweta. My experience spans web development, business operations, data
              analysis, UI/UX design, backend technologies, and product database management.
            </p>
            <p>
              I&apos;m interested in cybersecurity, technology, research, and environmental
              issues - combining analytical thinking, technical skills, and creativity to build
              practical products. Outside of work, I&apos;m usually coding, learning something new,
              sketching, editing videos, reading, or exploring whatever interests me that week.
            </p>
          </div>
        </section>

        {/* PROJECTS */}
        <ResumxProjectsCarousel projects={allProjects} />

        {/* CONTACT (Excludes Phone, Meeting, Website, X per user) */}
        <section
          id="contact"
          className="w-full max-w-[540px] min-[1200px]:max-w-[760px] mx-auto flex flex-col gap-4 scroll-mt-10"
        >
          <h2 className="text-[12px] font-normal leading-[1.4] tracking-[0.02em] uppercase text-[var(--text-secondary)]">
            Contact
          </h2>
          <div className="flex flex-col">
            {CONTACT_ROWS.map((row) => (
              <a
                key={row.label}
                href={row.href}
                target={row.external ? "_blank" : undefined}
                rel={row.external ? "noreferrer" : undefined}
                className="group grid grid-cols-[120px_1fr] sm:grid-cols-[160px_1fr] items-center py-2.5 border-b border-[var(--border-color)] text-[14px] min-[1200px]:text-[15px] leading-[1.5] transition-colors duration-300"
              >
                <span className="text-[var(--text-secondary)]">{row.label}</span>
                <span className="text-[var(--text-primary)] group-hover:text-[var(--text-secondary)] group-hover:translate-x-1 transition-all duration-300">
                  {row.value}
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="w-full max-w-[540px] min-[1200px]:max-w-[760px] mx-auto py-1 text-[14px] leading-[1.5] text-[var(--text-secondary)]">
          <p>&copy; {new Date().getFullYear()} Shweta Pandya</p>
        </footer>

        {/* Mobile & Tablet Bottom Social Row */}
        <div className="w-full max-w-[520px] mx-auto pt-2 min-[1200px]:hidden">
          <ResumxSocialRow />
        </div>
      </main>
    </div>
  );
}
