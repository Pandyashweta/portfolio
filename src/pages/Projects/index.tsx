import { useEffect } from "react";
import { Link, useNavigate, useSearchParams, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Calendar, ExternalLink } from "lucide-react";
import ResumxSidebar, { ResumxSocialRow } from "../../components/resumx/ResumxSidebar";
import ThemeToggle from "../../components/common/ThemeToggle";
import { figmaProjects, codingProjects } from "../../data/projects";
import type { ProjectData } from "../../types";

export default function ProjectsPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { category: paramCategory } = useParams();

  const raw = paramCategory || searchParams.get("category");
  const activeCategory: "uiux" | "coding" | null =
    raw === "uiux" || raw === "ui-ux"
      ? "uiux"
      : raw === "coding" || raw === "engineering" || raw === "developer"
      ? "coding"
      : null;

  useEffect(() => {
    document.title = "Projects | Shweta Pandya";
    if (typeof window !== "undefined") {
      window.scrollTo(0, 0);
    }
  }, [activeCategory]);

  const filters = [
    { id: null, label: "All", path: "/projects" },
    { id: "coding", label: "Developer", path: "/projects?category=developer" },
    { id: "uiux", label: "UI/UX", path: "/projects?category=uiux" },
  ] as const;

  const renderCard = (project: ProjectData) => {
    return (
      <div
        key={project.id}
        className="group flex flex-col rounded-[16px] p-1 border border-[var(--border-color)] hover:border-[var(--border-hover)] bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] transition-all duration-300"
      >
        <Link
          to={`/projects/${project.id}`}
          className="block w-full aspect-[16/10] rounded-[12px] overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
          style={{ boxShadow: "0px 4px 28px 0px rgba(0, 0, 0, 0.05)" }}
        >
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </Link>

        <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
          <div>
            <Link
              to={`/projects/${project.id}`}
              className="inline-flex items-center gap-1.5 text-[15px] font-medium leading-[1.4] text-[var(--text-primary)] hover:text-[var(--text-secondary)] transition-colors"
            >
              <span>{project.title}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-secondary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>

            {project.description && (
              <p className="mt-1.5 text-[13px] leading-[1.5] text-[var(--text-secondary)] line-clamp-2">
                {project.description}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border-color)]">
            {project.year ? (
              <span className="inline-flex items-center gap-1.5 text-[12px] text-[var(--text-secondary)]">
                <Calendar className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
                <span>{project.year}</span>
              </span>
            ) : (
              <span />
            )}

            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[12px] text-[var(--text-primary)] hover:text-[var(--text-secondary)] transition-colors"
              >
                <span>
                  {project.url.includes("figma")
                    ? "Figma"
                    : project.url.includes("github")
                    ? "GitHub"
                    : "Live"}
                </span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen w-full min-[1200px]:pl-[420px]">
      <div className="fixed top-6 right-6 z-40">
        <ThemeToggle />
      </div>

      <ResumxSidebar />

      <main
        id="main-content"
        className="w-full flex flex-col gap-10 px-4 pb-12 sm:px-6 min-[1200px]:px-12 min-[1200px]:pt-10 min-[1200px]:pb-10"
      >
        {/* Top Header & Category Filter */}
        <section className="w-full max-w-[540px] min-[1200px]:max-w-[760px] mx-auto flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-300"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h1 className="text-[20px] min-[1200px]:text-[24px] font-medium leading-[1.4] tracking-[0.01em] text-[var(--text-primary)]">
              Projects
            </h1>

            <div className="inline-flex items-center gap-1.5 self-start sm:self-auto">
              {filters.map((f) => {
                const active = activeCategory === f.id;
                return (
                  <button
                    key={f.label}
                    type="button"
                    onClick={() => navigate(f.path)}
                    className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-[13px] border transition-colors cursor-pointer ${
                      active
                        ? "bg-[var(--text-primary)] text-[var(--bg-primary)] border-[var(--text-primary)] font-medium"
                        : "bg-transparent text-[var(--text-secondary)] border-[var(--border-color)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Developer Projects */}
        {(activeCategory === null || activeCategory === "coding") && (
          <section className="w-full max-w-[540px] min-[1200px]:max-w-[760px] mx-auto flex flex-col gap-3">
            <h2 className="text-[12px] font-normal leading-[1.4] tracking-[0.02em] uppercase text-[var(--text-secondary)]">
              Developer • Personal
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {codingProjects.map(renderCard)}
            </div>
          </section>
        )}

        {/* UI/UX Projects */}
        {(activeCategory === null || activeCategory === "uiux") && (
          <section className="w-full max-w-[540px] min-[1200px]:max-w-[760px] mx-auto flex flex-col gap-3">
            <h2 className="text-[12px] font-normal leading-[1.4] tracking-[0.02em] uppercase text-[var(--text-secondary)]">
              UI/UX Design
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {figmaProjects.map(renderCard)}
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="w-full max-w-[540px] min-[1200px]:max-w-[760px] mx-auto py-1 text-[14px] leading-[1.5] text-[var(--text-secondary)]">
          <p>&copy; {new Date().getFullYear()} Shweta Pandya</p>
        </footer>

        {/* Mobile & Tablet Bottom Social Row */}
        <div className="w-full max-w-[540px] mx-auto pt-2 min-[1200px]:hidden">
          <ResumxSocialRow />
        </div>
      </main>
    </div>
  );
}
