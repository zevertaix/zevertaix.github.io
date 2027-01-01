import type { Editable } from "@/lib/content";

export type SkillGroup = { title: string; emoji: string; skills: Editable[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Mobile Development",
    emoji: "📱",
    skills: ["React Native", "Expo", "React", "React Navigation", "Reanimated", "Skia", "Push notifications (OneSignal)", "Bluetooth LE", "Geolocation", "Camera", "Audio", "Video", "Microphone"],
  },
  { title: "Programming Languages", emoji: "⌨️", skills: ["TypeScript", "JavaScript"] },
  { title: "State Management", emoji: "🗂️", skills: ["Redux", "Redux Toolkit", "Redux Saga", "Zustand", "MobX"] },
  { title: "Backend & Integrations", emoji: "🔌", skills: ["Firebase", "REST API", "GraphQL"] },
  { title: "DevOps", emoji: "⚙️", skills: ["CI/CD", "Expo EAS", "CodePush", "App Center", "GitHub Actions", "Git", "GitHub", "GitLab", "Bitbucket"] },
  { title: "Testing", emoji: "🧪", skills: ["Detox (E2E)", "Maestro", "Storybook"] },
  { title: "Architecture & UI", emoji: "📐", skills: ["OOP", "MVC", "Atomic design", "Compound components", "CDD", "Monorepo", "PropTypes", "Bootstrap"] },
  { title: "AI-Assisted Development", emoji: "🤖", skills: ["Agentic harness", "MCP", "Claude", "GPT", "GitHub Copilot"] },
  { title: "Project Management", emoji: "📋", skills: ["Jira (Kanban, Scrum)", "Linear", "Trello", "Hubstaff"] },
];

/** The short list on the homepage. */
export const featuredSkills = ["React Native", "Expo", "TypeScript", "JavaScript", "React", "Redux", "Zustand", "MobX", "GraphQL", "Firebase", "Skia", "Detox", "CI/CD"];
