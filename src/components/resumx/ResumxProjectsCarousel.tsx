import { useState, useRef, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { Calendar, User, Folder, ChevronLeft, ChevronRight } from "lucide-react";
import type { ProjectData } from "../../types";

const CARD_STEP_PX = 536; // 500px card width + 36px (gap-9)

interface ResumxProjectsCarouselProps {
  projects: ProjectData[];
}

function ProjectCard({ project }: { project: ProjectData }) {
  const shortCategory = project.tags?.[0] ?? project.category.split("•")[0].trim();

  return (
    <Link
      to={`/projects/${project.id}`}
      className="group block w-full min-[1200px]:w-[500px] shrink-0 rounded-[16px] p-1 border border-[var(--border-color)] hover:border-[var(--border-hover)] bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] transition-all duration-300"
    >
      {/* Top Preview Image */}
      <div
        className="w-full aspect-[16/10] rounded-[12px] overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
        style={{ boxShadow: "0px 4px 28px 0px rgba(0, 0, 0, 0.05)" }}
      >
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>

      {/* Bottom Metadata Row */}
      <div className="p-3">
        <div className="min-w-0">
          <h3 className="text-[14px] min-[1200px]:text-[15px] font-normal leading-[1.5] text-[var(--text-primary)] truncate">
            {project.title}
          </h3>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-[13px] min-[1200px]:text-[14px] leading-[1.5] text-[var(--text-secondary)]">
            {project.year && (
              <span className="inline-flex items-center gap-1.5 pr-1">
                <Calendar className="w-4 h-4 shrink-0" strokeWidth={1.6} />
                <span>{project.year}</span>
              </span>
            )}
            {project.role && (
              <span className="inline-flex items-center gap-1.5 pr-1">
                <User className="w-4 h-4 shrink-0" strokeWidth={1.6} />
                <span>{project.role}</span>
              </span>
            )}
            {shortCategory && (
              <span className="inline-flex items-center gap-1.5 pr-1">
                <Folder className="w-4 h-4 shrink-0" strokeWidth={1.6} />
                <span>{shortCategory}</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function ResumxProjectsCarousel({
  projects,
}: ResumxProjectsCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [maxTranslate, setMaxTranslate] = useState(() =>
    Math.max(0, projects.length * CARD_STEP_PX - 36 - 760)
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const updateBounds = useCallback(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;
    setMaxTranslate(Math.max(0, track.scrollWidth - container.clientWidth));
  }, []);

  useEffect(() => {
    updateBounds();
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(updateBounds);
    observer.observe(container);
    return () => observer.disconnect();
  }, [updateBounds, projects.length]);

  const maxIndex = Math.max(0, projects.length - 1);
  const translateX = Math.min(activeIndex * CARD_STEP_PX, maxTranslate);
  const isAtStart = translateX <= 0;
  const isAtEnd = translateX >= maxTranslate;

  const handlePrev = () => setActiveIndex((prev) => Math.max(0, prev - 1));
  const handleNext = () => setActiveIndex((prev) => Math.min(maxIndex, prev + 1));

  return (
    <section id="projects" className="w-full max-w-[540px] min-[1200px]:max-w-[760px] mx-auto flex flex-col gap-3">
      {/* Header aligned with the content column */}
      <div className="w-full flex items-center justify-between">
        <h2 className="text-[12px] font-normal leading-[1.4] tracking-[0.02em] uppercase text-[var(--text-secondary)]">
          Projects
        </h2>
        <Link
          to="/projects"
          className="text-[12px] font-normal leading-[1.4] tracking-[0.02em] uppercase text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-300"
        >
          View All →
        </Link>
      </div>

      {/* Tablet / Mobile: Vertical Stack */}
      <div className="w-full flex flex-col gap-4 min-[1200px]:hidden">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {/* Desktop (>= 1200px): Horizontal Carousel aligned to left edge & bleeding right */}
      <div ref={containerRef} className="hidden min-[1200px]:block relative w-full overflow-hidden">
        <div
          ref={trackRef}
          className="flex gap-9 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${translateX}px)` }}
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Left Edge Fade Mask when scrolled */}
        {!isAtStart && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 bottom-0 w-12 z-10"
            style={{
              background: "linear-gradient(90deg, var(--bg-primary) 20%, transparent 100%)",
            }}
          />
        )}

        {/* Right Edge Fade Mask when more projects remain to the right */}
        {!isAtEnd && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 bottom-0 w-24 z-10"
            style={{
              background: "linear-gradient(270deg, var(--bg-primary) 0%, transparent 100%)",
            }}
          />
        )}

        {/* Floating Left / Right Carousel Controls */}
        {!isAtStart && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous project"
            className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[var(--bg-dock)]/90 backdrop-blur-md border border-[var(--border-hover)] text-[var(--text-primary)] flex items-center justify-center shadow-lg hover:scale-105 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        {!isAtEnd && (
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next project"
            className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[var(--bg-dock)]/90 backdrop-blur-md border border-[var(--border-hover)] text-[var(--text-primary)] flex items-center justify-center shadow-lg hover:scale-105 transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>
    </section>
  );
}
