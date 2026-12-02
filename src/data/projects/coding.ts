import calendarQThumbnail from "../../assets/images/projects/calendar-q-thumbnail.jpg";
import calendarQHero from "../../assets/images/projects/calendar-q-hero.png";
import calendarQMonth from "../../assets/images/projects/calendar-q-month.png";
import flowstateThumbnail from "../../assets/images/projects/flowstate-thumbnail.jpg";
import flowstateWorkspaceSignin from "../../assets/images/projects/flowstate-workspace-signin.png";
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
    facts: [
      { label: "Type", value: "Personal Project" },
      { label: "Platform", value: "Web & Offline-First" },
      { label: "Year", value: "2026" },
    ],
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
    url: "https://calander-v1.vercel.app/",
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
    category: "Developer • Voice-Driven AI Automation",
    image: flowstateThumbnail,
    description:
      "Voice-driven enterprise workflow automation that turns spoken or text instructions into runbook-grounded workflows, department-routed tasks, and 5-tier RBAC approval queues.",
    year: "2026",
    client: "Personal Project",
    duration: "Personal Build",
    role: "Creator & Developer",
    tags: ["Voice AI", "Grounded RAG", "5-Tier RBAC"],
    facts: [
      { label: "Type", value: "Personal Project" },
      { label: "AI Engine", value: "Gemini & Grounded RAG" },
      { label: "Year", value: "2026" },
    ],
    story: {
      challenge:
        "Operations teams lose hours translating spoken decisions and scattered SOPs into manual tickets, policy checks, and follow-up pings—while ungrounded AI tools lack tenant isolation, policy citations, and human authorization gates.",
      approach:
        "Designed the updated Flowstate. editorial web platform—complete with an interactive app.flowstate.ai workflow preview, 4-tool operations walkthrough, blog archive, FAQ, and 3D shader early-access waitlist—backed by a voice-and-text AI Command Center, PDF/DOCX/TXT RAG Knowledge Base, and 5-tier RBAC Approvals Queue.",
      results:
        "Delivered an installable, browser-native PWA supporting isolated Personal and Organization workspaces, custom departments, webhooks/REST integrations, and verifiable .csv, .json, and .txt audit trail receipts.",
    },
    url: "https://flowstate-v1.vercel.app/",
    images: [
      flowstateThumbnail,
      flowstateWorkspaceSignin,
    ],
    resources: [
      {
        label: "GitHub",
        url: "https://github.com/Pandyashweta/Flowstate",
      },
    ],
  },
];
