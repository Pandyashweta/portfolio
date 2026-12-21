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
        className="w-full flex flex-col gap-10 px-4 pb-12 sm:px-6 min-[1200px]:px-12 min-[1200px]:pt-10 min-[1200px]:pb-10"
      >
        {/* ABOUT ME */}
        <section
          id="intro"
          className="w-full max-w-[540px] min-[1200px]:max-w-[760px] mx-auto flex flex-col gap-3 scroll-mt-10"
        >
          <h2 className="text-[12px] font-normal leading-[1.4] tracking-[0.02em] uppercase text-[var(--text-secondary)]">
            About Me
          </h2>
          <div className="flex flex-col gap-5 text-[14px] min-[1200px]:text-[15px] font-normal leading-[1.5] text-[var(--text-primary)]">
            <p>
              Hi, I&apos;m Shweta. My background spans software development, web technologies,
              backend development, database management, data analysis, and UI/UX design. I&apos;m
              interested in cybersecurity, software engineering, system development, and emerging
              technologies.
            </p>
            <p>
              I enjoy coding, building applications, exploring new technologies, solving technical
              problems, and learning how systems work. Outside of work, I spend my time working on
              projects, researching, sketching, and experimenting with creative and technical ideas.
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
