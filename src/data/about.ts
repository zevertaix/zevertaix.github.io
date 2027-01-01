import type { Editable } from "@/lib/content";

export const about = {
  /** Shown on the homepage and at the top of /about. */
  intro:
    "I'm a passionate developer from Ukraine, currently living in Riga, Latvia. I specialize in React Native, TypeScript and modern technologies. I enjoy solving complex problems and creating products that people love.",

  career: [
    "I started in 2019 with my own React Native and React projects. In 2021 I joined PettersonApps as a React Native Developer and stayed until 2026, building apps for clients in healthcare, education, e-commerce and streaming.",
    "In 2026 I moved to Accenture Baltics, where I work as a React Native Developer in the Digital Song department, building products with modern technologies and AI enablement.",
    "I enjoy sharing what I know and have mentored junior developers for two years. The projects I have worked on have reached more than 200,000 active users worldwide.",
  ] as Editable[],

  professionalInterests: [
    "Mobile applications with React Native",
    "Products that can scale",
    "3D simulation in Godot",
    "AI enablement and agentic harnesses",
    "Working with Claude and GPT",
  ] as Editable[],

  personalInterests: [
    "Travelling",
    "Going to the gym",
    "Walks and active recreation",
    "Padel",
  ] as Editable[],
};
