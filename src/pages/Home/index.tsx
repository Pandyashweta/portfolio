import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import ResumxSidebar from "../../components/resumx/ResumxSidebar";
import ResumxProjectsCarousel from "../../components/resumx/ResumxProjectsCarousel";
import ThemeToggle from "../../components/common/ThemeToggle";
import { allProjects } from "../../data/projects";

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
        className="w-full min-[1200px]:min-h-screen flex flex-col min-[1200px]:justify-center gap-10 px-4 pb-12 sm:px-6 min-[1200px]:px-12 min-[1200px]:py-10"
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

        {/* FOOTER */}
        <footer className="w-full max-w-[540px] min-[1200px]:max-w-[760px] mx-auto py-1 text-[14px] leading-[1.5] text-[var(--text-secondary)]">
          <p>&copy; {new Date().getFullYear()} Shweta Pandya</p>
        </footer>
      </main>
    </div>
  );
}
