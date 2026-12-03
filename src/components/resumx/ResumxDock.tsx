import { useState, useEffect } from "react";
import { User, Briefcase, Mail, Sun, Moon } from "lucide-react";

const DOCK_SECTIONS = [
  { id: "intro", label: "Intro", icon: User },
  { id: "projects", label: "Projects", icon: Briefcase },
  { id: "contact", label: "Contact", icon: Mail },
];

export default function ResumxDock() {
  const [activeId, setActiveId] = useState("intro");
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const saved = localStorage.getItem("portfolio_theme_v2");
    if (saved === "light") setTheme("light");

    const onThemeChange = (e: Event) => {
      const detail = (e as CustomEvent<"dark" | "light">).detail;
      if (detail) setTheme(detail);
    };
    window.addEventListener("portfolio-theme-change", onThemeChange);
    return () => window.removeEventListener("portfolio-theme-change", onThemeChange);
  }, []);

  useEffect(() => {
    const elements = DOCK_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    const root = document.documentElement;
    if (next === "light") {
      root.classList.add("theme-white");
      root.classList.remove("dark");
    } else {
      root.classList.remove("theme-white");
      root.classList.add("dark");
    }
    localStorage.setItem("portfolio_theme_v2", next);
    window.dispatchEvent(new CustomEvent("portfolio-theme-change", { detail: next }));
  };

  return (
    <>
      {/* 104px Fixed Bottom Fade Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-0 right-0 min-[1200px]:left-[420px] h-[104px] z-30"
        style={{
          background: "linear-gradient(180deg, transparent 0%, var(--bg-primary) 75%)",
        }}
      />

      {/* Floating Dock */}
      <nav
        aria-label="Section navigation"
        className="fixed bottom-8 left-0 right-0 min-[1200px]:left-[420px] z-40 flex justify-center pointer-events-none px-4"
      >
        <div
          className="pointer-events-auto flex items-center gap-2.5 rounded-[44px] p-1.5 bg-[var(--bg-dock)] border border-[var(--border-subtle)]"
          style={{
            boxShadow:
              "inset 0px 1px 0px 0px var(--dock-inset), 0px 0.3px 1.02px -1.25px rgba(0,0,0,0.11), 0px 1.14px 3.89px -2.5px rgba(0,0,0,0.10), 0px 5px 17px -3.75px rgba(0,0,0,0.04)",
          }}
        >
          {DOCK_SECTIONS.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                aria-label={item.label}
                title={item.label}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "text-[var(--text-primary)] opacity-100 bg-[var(--bg-elevated)]"
                    : "text-[var(--text-primary)] opacity-40 hover:opacity-85"
                }`}
              >
                <Icon className="w-4 h-4" strokeWidth={1.8} />
              </button>
            );
          })}

          <span className="w-px h-4 bg-[var(--border-color)] mx-0.5" aria-hidden="true" />

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Light mode" : "Dark mode"}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[var(--text-primary)] opacity-45 hover:opacity-100 transition-opacity duration-200 cursor-pointer"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4" strokeWidth={1.8} />
            ) : (
              <Moon className="w-4 h-4" strokeWidth={1.8} />
            )}
          </button>
        </div>
      </nav>
    </>
  );
}
