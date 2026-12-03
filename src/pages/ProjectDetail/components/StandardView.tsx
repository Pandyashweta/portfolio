import { useState, useEffect, useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ExternalLink,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from "lucide-react";
import type { ProjectData } from "../../../types";
import { getImageCaption } from "../utils/captions";
import ResumxSidebar, { ResumxSocialRow } from "../../../components/resumx/ResumxSidebar";
import ThemeToggle from "../../../components/common/ThemeToggle";

interface StandardViewProps {
  project: ProjectData;
}

export default function StandardView({ project }: StandardViewProps) {
  useEffect(() => {
    document.title = `${project.title} | Shweta Pandya`;
  }, [project.title]);

  const tags = project.tags || [
    project.category.split("•")[1]?.trim() || "UI/UX Design",
    "Figma",
  ];

  const facts = project.facts || [
    { label: "Role", value: project.role || "Product Designer" },
    { label: "Timeline", value: project.duration || "4 Weeks" },
    { label: "Client", value: project.client || "Self Project" },
    { label: "Year", value: project.year || "2026" },
  ];

  const { challenge: challengeText, approach: approachText, results: resultsText } =
    project.story;

  const galleryImages =
    project.images.length > 0 ? project.images : [project.image];
  const screenImages = galleryImages.slice(1);

  const isFigma =
    project.category.toLowerCase().includes("figma") ||
    project.category.toLowerCase().includes("ui/ux");
  const backCategoryUrl = isFigma
    ? "/projects?category=uiux"
    : "/projects?category=developer";

  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const screensRef = useRef<HTMLDivElement | null>(null);

  const scrollScreens = (direction: "prev" | "next") => {
    const el = screensRef.current;
    if (!el) return;
    const offset = direction === "next" ? 476 : -476;
    el.scrollBy({ left: offset, behavior: "smooth" });
  };

  const handleCloseModal = useCallback(() => {
    setSelectedImageIndex(null);
  }, []);

  const handlePrevImage = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      setSelectedImageIndex((prev) =>
        prev !== null ? (prev - 1 + galleryImages.length) % galleryImages.length : null
      );
    },
    [galleryImages.length]
  );

  const handleNextImage = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      setSelectedImageIndex((prev) =>
        prev !== null ? (prev + 1) % galleryImages.length : null
      );
    },
    [galleryImages.length]
  );

  useEffect(() => {
    if (selectedImageIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleCloseModal();
      if (e.key === "ArrowLeft") handlePrevImage();
      if (e.key === "ArrowRight") handleNextImage();
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImageIndex, handleCloseModal, handlePrevImage, handleNextImage]);

  const storySections = [
    { label: "The Challenge", text: challengeText },
    { label: "The Approach", text: approachText },
    { label: "The Results", text: resultsText },
  ].filter((s) => Boolean(s.text));

  return (
    <>
      <div className="min-h-screen w-full min-[1200px]:pl-[420px]">
        <div className="fixed top-6 right-6 z-40">
          <ThemeToggle />
        </div>

        <ResumxSidebar />

        <main
          id="main-content"
          className="w-full flex flex-col gap-10 px-4 pb-12 sm:px-6 min-[1200px]:px-12 min-[1200px]:pt-10 min-[1200px]:pb-10"
        >
          {/* Breadcrumb + Header */}
          <section className="w-full max-w-[540px] min-[1200px]:max-w-[760px] mx-auto flex flex-col gap-5">
            <div>
              <Link
                to={backCategoryUrl}
                className="inline-flex items-center gap-1.5 text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-300"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Work</span>
              </Link>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-[12px] tracking-[0.02em] uppercase text-[var(--text-secondary)]">
                {project.category}
              </span>
              <h1 className="text-[22px] sm:text-[26px] font-medium leading-[1.3] tracking-[0.01em] text-[var(--text-primary)]">
                {project.title}
              </h1>
              <p className="text-[14px] min-[1200px]:text-[15px] leading-[1.6] text-[var(--text-primary)] mt-1">
                {project.description}
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-[6px]">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full border border-[var(--border-color)] px-[10px] py-[4px] text-[13px] text-[var(--text-secondary)]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Action Links */}
            {(project.url || (project.resources && project.resources.length > 0)) && (
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] px-4 py-2 text-[13px] font-medium hover:opacity-90 transition-opacity"
                  >
                    <span>
                      {project.url.includes("figma")
                        ? "Figma"
                        : project.url.includes("github")
                        ? "GitHub"
                        : "Live Site"}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                {project.resources?.map((res, idx) => (
                  <a
                    key={idx}
                    href={res.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-color)] hover:border-[var(--border-hover)] bg-[var(--bg-card)] px-4 py-2 text-[13px] text-[var(--text-primary)] transition-colors"
                  >
                    <span>{res.label}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[var(--text-secondary)]" />
                  </a>
                ))}
              </div>
            )}
          </section>

          {/* Hero Preview Image */}
          <section className="w-full max-w-[540px] min-[1200px]:max-w-[760px] mx-auto">
            <div className="relative rounded-[16px] p-1 border border-[var(--border-color)] bg-[var(--bg-card)]">
              <div
                className="relative w-full aspect-[16/10] rounded-[12px] overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
                style={{ boxShadow: "0px 4px 28px 0px rgba(0, 0, 0, 0.05)" }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center"
                />
                <button
                  type="button"
                  onClick={() => setSelectedImageIndex(0)}
                  className="absolute bottom-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-black/55 hover:bg-black/75 backdrop-blur-md border border-white/15 px-3 py-1.5 text-[12px] font-medium text-white transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3 h-3" />
                  <span>Expand</span>
                </button>
              </div>
            </div>
          </section>

          {/* Key Facts (Resumx key-value divider rows) */}
          {facts.length > 0 && (
            <section className="w-full max-w-[540px] min-[1200px]:max-w-[760px] mx-auto flex flex-col gap-3">
              <h2 className="text-[12px] font-normal leading-[1.4] tracking-[0.02em] uppercase text-[var(--text-secondary)]">
                Details
              </h2>
              <div className="flex flex-col">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-center justify-between py-2.5 border-b border-[var(--border-color)] text-[14px] min-[1200px]:text-[15px] leading-[1.5]"
                  >
                    <span className="text-[var(--text-secondary)]">{fact.label}</span>
                    <span className="text-[var(--text-primary)]">{fact.value}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Key Features */}
          {project.features && project.features.length > 0 && (
            <section className="w-full max-w-[540px] min-[1200px]:max-w-[760px] mx-auto flex flex-col gap-3">
              <h2 className="text-[12px] font-normal leading-[1.4] tracking-[0.02em] uppercase text-[var(--text-secondary)]">
                Key Features
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-[14px] min-[1200px]:text-[15px] leading-[1.5] text-[var(--text-primary)]">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--text-secondary)] shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Story: Challenge, Approach, Results */}
          {storySections.length > 0 && (
            <section className="w-full max-w-[540px] min-[1200px]:max-w-[760px] mx-auto flex flex-col gap-4">
              <h2 className="text-[12px] font-normal leading-[1.4] tracking-[0.02em] uppercase text-[var(--text-secondary)]">
                Overview
              </h2>
              <div className="flex flex-col gap-6">
                {storySections.map((section) => (
                  <div key={section.label} className="flex flex-col gap-1.5">
                    <h3 className="text-[14px] min-[1200px]:text-[15px] font-medium text-[var(--text-primary)]">
                      {section.label}
                    </h3>
                    <p className="text-[14px] min-[1200px]:text-[15px] leading-[1.6] text-[var(--text-secondary)]">
                      {section.text}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Screens / Horizontal Scrolling Gallery */}
          {screenImages.length > 0 && (
            <section className="w-full max-w-[540px] min-[1200px]:max-w-[760px] mx-auto flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="text-[12px] font-normal leading-[1.4] tracking-[0.02em] uppercase text-[var(--text-secondary)]">
                  Screens
                </h2>
                {screenImages.length > 1 && (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => scrollScreens("prev")}
                      aria-label="Scroll screens left"
                      className="w-7 h-7 rounded-full border border-[var(--border-color)] hover:border-[var(--border-hover)] bg-[var(--bg-card)] text-[var(--text-primary)] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollScreens("next")}
                      aria-label="Scroll screens right"
                      className="w-7 h-7 rounded-full border border-[var(--border-color)] hover:border-[var(--border-hover)] bg-[var(--bg-card)] text-[var(--text-primary)] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              <div
                ref={screensRef}
                className="flex flex-row flex-nowrap gap-4 overflow-x-auto pb-2 snap-x snap-mandatory"
              >
                {screenImages.map((imgSrc, idx) => {
                  const realIdx = idx + 1;
                  const caption = getImageCaption(project.id, imgSrc, realIdx);
                  return (
                    <button
                      key={realIdx}
                      type="button"
                      onClick={() => setSelectedImageIndex(realIdx)}
                      aria-label={caption}
                      className="group block w-[340px] sm:w-[480px] h-[210px] sm:h-[270px] shrink-0 snap-start rounded-[12px] overflow-hidden bg-[var(--bg-card)] cursor-pointer"
                    >
                      <img
                        src={imgSrc}
                        alt={caption}
                        loading="lazy"
                        className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                    </button>
                  );
                })}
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

      {/* Lightbox Modal */}
      {selectedImageIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-8"
          onClick={handleCloseModal}
        >
          <button
            type="button"
            onClick={handleCloseModal}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 z-50 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {galleryImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrevImage}
                aria-label="Previous image"
                className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-50 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNextImage}
                aria-label="Next image"
                className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-50 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div
            className="relative max-w-5xl max-h-[85vh] flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={galleryImages[selectedImageIndex]}
              alt={getImageCaption(
                project.id,
                galleryImages[selectedImageIndex],
                selectedImageIndex
              )}
              className="max-w-full max-h-[78vh] rounded-xl object-contain"
            />
            <p className="text-[13px] text-white/75">
              {getImageCaption(
                project.id,
                galleryImages[selectedImageIndex],
                selectedImageIndex
              )}{" "}
              ({selectedImageIndex + 1} / {galleryImages.length})
            </p>
          </div>
        </div>
      )}
    </>
  );
}
