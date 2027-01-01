import type { Editable } from "@/lib/content";

export type Job = {
  id: string;
  company: string;
  role: string;
  period: string;
  /** Short line under the dates. */
  note: string;
  summary: Editable;
  responsibilities: Editable[];
  technologies: Editable[];
  achievements: Editable[];
  contributions: Editable[];
};

/** Newest first. Empty lists are left out of the page. */
export const experience: Job[] = [
  {
    id: "accenture-baltics",
    company: "Accenture Baltics",
    role: "React Native Developer",
    period: "2026 – present",
    note: "Digital Song department",
    summary:
      "Building digital products with modern technologies and AI enablement in the Digital Song department, as part of a team of more than 50 people.",
    responsibilities: [
      "Developing mobile and web products with React Native and React in a shared monorepo",
      "Bringing AI into everyday development with agentic harnesses and MCP",
      "Covering key user flows with automated Maestro tests",
      "Planning and delivering work in sprints, using Scrum and Kanban",
    ],
    technologies: ["React Native", "React", "Monorepo", "Agentic harness", "MCP", "Maestro"],
    achievements: [],
    contributions: [],
  },
  {
    id: "pettersonapps",
    company: "PettersonApps",
    role: "React Native Developer, Mentor",
    period: "2021 – 2026",
    note: "Mobile app development",
    summary: "React Native development for clients in many fields, along with mentoring junior developers.",
    responsibilities: ["Developing mobile applications with React Native", "Mentoring junior developers"],
    technologies: ["React Native", "Redux", "React Navigation", "Geolocation", "Bluetooth LE", "Xcode", "Android Studio", "VS Code", "GitHub Copilot"],
    achievements: [
      "Contributed to apps that have reached more than 200,000 active users",
      "Worked on more than 20 apps across healthcare, education, e-commerce, streaming and other fields",
      "Built an infinite comment feed that handles more than 50,000 comments",
    ],
    contributions: [
      "Developed a complex comment system with a rich text editor, replies, user mentions and tags",
      "Added YouTube link handling to comments",
    ],
  },
  {
    id: "personal-projects",
    company: "Personal Projects",
    role: "Developer",
    period: "2019 – 2021",
    note: "Unpaid work",
    summary: "Pet projects in React Native and React.",
    responsibilities: [],
    technologies: ["React Native", "React"],
    achievements: [],
    contributions: [],
  },
];
