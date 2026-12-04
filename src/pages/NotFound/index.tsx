import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import ResumxSidebar from "../../components/resumx/ResumxSidebar";
import ThemeToggle from "../../components/common/ThemeToggle";

const ROWS = 7;
const COLS = 9;

export default function NotFoundPage() {
  useEffect(() => {
    document.title = "404 | Shweta Pandya";
  }, []);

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
        className="w-full min-[1200px]:min-h-screen flex flex-col min-[1200px]:justify-center gap-8 px-4 pb-12 sm:px-6 min-[1200px]:px-12 min-[1200px]:py-10"
      >
        <div className="w-full max-w-[540px] min-[1200px]:max-w-[760px] mx-auto flex flex-col gap-6">
          {/* Back Link */}
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-[13px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.6} />
              <span>Back to Home</span>
            </Link>
          </div>

          {/* 404 Card */}
          <section className="w-full rounded-[16px] border border-[var(--border-color)] bg-[var(--bg-card)] overflow-hidden">
            {/* Kinetic 4-0-4 Grid */}
            <div
              aria-hidden="true"
              className="relative w-full h-[300px] sm:h-[360px] overflow-hidden flex items-center justify-center border-b border-[var(--border-color)] bg-[var(--bg-elevated)]"
            >
              <div className="select-none pointer-events-none grid grid-cols-[repeat(9,120px)] sm:grid-cols-[repeat(9,160px)] auto-rows-[100px] sm:auto-rows-[130px] w-max shrink-0">
                {Array.from({ length: ROWS }).map((_, rIdx) =>
                  Array.from({ length: COLS }).map((__, cIdx) => {
                    const digit = (rIdx + cIdx) % 2 === 0 ? "4" : "0";
                    const colClass = cIdx % 2 === 0 ? "animate-col-a" : "animate-col-b";
                    const rowClass = rIdx % 2 === 0 ? "animate-row-a" : "animate-row-b";

                    return (
                      <div key={`${rIdx}-${cIdx}`} className={`w-full h-full ${colClass}`}>
                        <div
                          className={`w-full h-full flex items-center justify-center ${rowClass}`}
                        >
                          <span className="font-sans font-bold leading-[0.82] tracking-[-0.04em] text-[var(--text-primary)] text-[96px] sm:text-[128px]">
                            {digit}
                          </span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Metadata & Action */}
            <div className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex flex-col gap-1">
                <h1 className="text-[12px] font-normal leading-[1.4] tracking-[0.02em] uppercase text-[var(--text-secondary)]">
                  404 • Page Not Found
                </h1>
                <p className="text-[14px] min-[1200px]:text-[15px] font-normal leading-[1.5] text-[var(--text-primary)]">
                  This page doesn&apos;t exist or is still being crafted.
                </p>
              </div>

              <Link
                to="/projects"
                className="inline-flex items-center justify-center shrink-0 rounded-full border border-[var(--border-color)] hover:border-[var(--border-hover)] px-4 py-2 text-[13px] font-normal text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] transition-colors"
              >
                View Projects →
              </Link>
            </div>
          </section>

          {/* Footer */}
          <footer className="py-1 text-[14px] leading-[1.5] text-[var(--text-secondary)]">
            <p>&copy; {new Date().getFullYear()} Shweta Pandya</p>
          </footer>
        </div>
      </main>
    </div>
  );
}
