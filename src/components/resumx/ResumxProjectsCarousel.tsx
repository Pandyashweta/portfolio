import { Link } from "react-router-dom";
import { Calendar, User, Folder } from "lucide-react";
import type { ProjectData } from "../../types";

interface ResumxProjectsCarouselProps {
  projects: ProjectData[];
}

function ProjectCard({ project }: { project: ProjectData }) {
  const shortCategory = project.tags?.[0] ?? project.category.split("•")[0].trim();

  return (
    <Link
      to={`/projects/${project.id}`}
      className="group flex flex-col w-full h-full p-1 border border-[var(--border-color)] hover:border-[var(--border-hover)] bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] transition-all duration-300"
    >
      {/* Top Preview Image */}
      <div
        className="w-full aspect-[16/10] overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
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
      <div className="p-3 flex-1 flex flex-col justify-between">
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

      {/* Responsive Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
