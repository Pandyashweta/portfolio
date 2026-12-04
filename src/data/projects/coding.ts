import calendarQThumbnail from "../../assets/images/projects/calendar-q-thumbnail.jpg";
import calendarQHero from "../../assets/images/projects/calendar-q-hero.png";
import calendarQMonth from "../../assets/images/projects/calendar-q-month.png";
import flowstateThumbnail from "../../assets/images/projects/flowstate-thumbnail.jpg";
import flowstateHome from "../../assets/images/projects/flowstate-home.png";
import flowstateWorkspaceSignin from "../../assets/images/projects/flowstate-workspace-signin.png";
import pyprojectHome from "../../assets/images/projects/pyproject-home.png";
import n01BotHome from "../../assets/images/projects/n01-bot-home.png";
import type { ProjectData } from "../../types";

export const codingProjects: ProjectData[] = [
  {
    id: "calendar-q",
    title: "calendar.q",
    category: "Developer • Universal Calendar & Time Platform",
    image: calendarQThumbnail,
    description:
      "A local-first universal calendar platform supporting 18 world calendar systems, custom calendar layers, agenda & task management, a focus timer, availability slot sharing, dark & light themes, and offline support.",
    year: "2026",
    client: "Personal Project",
    duration: "Personal Build",
    role: "Creator & Developer",
    tags: ["Universal Calendar", "18 World Calendars", "Offline-First"],
    facts: [],
    features: [
      "18 World Calendar Systems",
      "Custom Calendar Layers",
      "Agenda & Task Management",
      "Focus Timer",
      "Availability Slot Sharing",
      "Dark & Light Themes",
      "Offline Support",
    ],
    story: {
      challenge:
        "Most calendar apps lack support for multiple calendar systems, regional festivals, and traditional calendars in one place.",
      approach:
        "Built a universal calendar platform supporting 18 world calendar systems, Gujarati Panchang, regional holidays, event management, tasks, focus timer, and availability sharing.",
      results:
        "Created a fast, privacy-focused calendar with offline support, persistent data storage, custom calendar layers, and dark/light themes.",
    },
    url: "https://calq-dotproject.vercel.app/",
    images: [
      calendarQThumbnail,
      calendarQHero,
      calendarQMonth,
    ],
    resources: [
      {
        label: "GitHub",
        url: "https://github.com/Pandyashweta/cal.q",
      },
    ],
  },
  {
    id: "flowstate",
    title: "FLOWSTATE",
    category: "Developer • Workflow & Task Workspace",
    image: flowstateThumbnail,
    description:
      "A clean workspace for managing personal and professional tasks, structured workflows, knowledge base documents, and team approvals in one dashboard.",
    year: "2026",
    client: "Personal Project",
    duration: "Personal Build",
    role: "Creator & Developer",
    tags: ["Workflows", "Task Management", "Knowledge Base"],
    facts: [],
    features: [
      "Personal & Organization Workspaces",
      "Structured Workflows & Tasks",
      "Knowledge Base Documents",
      "Pending Approvals Queue",
      "Interactive Dashboard Preview",
    ],
    story: {
      challenge:
        "Tasks, team workflows, runbooks, and approval requests often live in separate tools, making it hard to see what is running and what needs sign-off.",
      approach:
        "Built Flowstate to bring active workflows, open tasks, linked documents, and approvals together in one clean dashboard, with separate personal and team workspaces.",
      results:
        "Created an easy-to-use workspace where teams and individuals can track live workflows, attach reference docs, and handle approvals without clutter.",
    },
    url: "https://flowstate-dotproject.vercel.app/",
    images: [
      flowstateThumbnail,
      flowstateHome,
      flowstateWorkspaceSignin,
    ],
    resources: [
      {
        label: "GitHub",
        url: "https://github.com/Pandyashweta/Flowstate",
      },
    ],
  },
  {
    id: "pyproject",
    title: "Python Project Library",
    category: "Developer • Open-Source Python Showcase",
    image: pyprojectHome,
    description:
      "A curated library of live open-source Python projects on GitHub across Web & APIs, AI & Machine Learning, Data Visualization, CLI, and Scraping.",
    year: "2025",
    client: "Personal Project",
    duration: "Personal Build",
    role: "Creator & Developer",
    tags: ["Python", "Open Source", "GitHub Showcase"],
    facts: [],
    features: [
      "Curated GitHub Showcase",
      "Instant Project Search",
      "10+ Topic Categories",
      "Community Project Submissions",
      "Live GitHub & Website Links",
    ],
    story: {
      challenge:
        "Discovering quality, active open-source Python repositories on GitHub across different domains often means sifting through scattered lists and outdated bookmarks.",
      approach:
        "Built a clean, searchable showcase of curated open-source Python projects organized by category - covering Web & APIs, AI & ML, Data Visualization, CLI & Automation, and Scraping - with direct links to each GitHub repository and live site.",
      results:
        "Delivered a fast, minimal directory featuring 36+ curated Python repositories with instant search, category filtering, and an option for users to submit new projects.",
    },
    url: "https://pyproject-dev.vercel.app/",
    images: [pyprojectHome],
    resources: [
      {
        label: "GitHub",
        url: "https://github.com/Pandyashweta/pyproject",
      },
    ],
  },
  {
    id: "n01-bot",
    title: "N01.BOT",
    category: "Developer • Autonomous Engineering Intelligence",
    image: n01BotHome,
    description:
      "Turn any supported GitHub repository into ready-to-solve coding challenges, complete with task specs, tests, and working reference solutions.",
    year: "2026",
    client: "Personal Project",
    duration: "Personal Build",
    role: "Creator & Developer",
    tags: ["Developer Tools", "AI Engineering", "GitHub"],
    facts: [],
    features: [
      "Repository Analysis",
      "Idea Discovery",
      "Task Generation",
      "Test Generation",
      "Reference Solutions",
      "Task Evaluation",
    ],
    story: {
      challenge:
        "Creating realistic, codebase-grounded coding challenges with working tests and solutions takes hours of manual review.",
      approach:
        "Built a 6-step pipeline that reads a GitHub repository, understands how the codebase works, spots improvements or new features, and turns them into structured coding tasks.",
      results:
        "Produces ready-to-solve coding challenges directly from real repositories, complete with task descriptions, automated tests, and verified reference solutions.",
    },
    url: "https://n01-bot.vercel.app/",
    images: [n01BotHome],
    resources: [
      {
        label: "GitHub",
        url: "https://github.com/Pandyashweta/N01.BOT",
      },
    ],
  },
];
