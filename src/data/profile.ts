import { appWork } from "./app-work";

export const profile = {
  name: "Vladyslav",
  role: "React Native Developer & Software Engineer",
  tagline: "I build modern mobile applications, scalable products and love turning ideas into reality.",

  /**
   * true:  unwritten details show up as dashed "to add" notes.
   * false: unwritten details, and sections with nothing else in them, are hidden.
   */
  showPlaceholders: true,

  availability: { open: true, label: "Available for opportunities" },

  /** Link for the "Download CV" button in the header, opened in a new tab. null shows "Get in touch" instead. */
  cv: "https://docs.google.com/document/d/1iWZENlpOiMnpC7vaZnrQMyCLrIlTAqjzUV1v3pLq-BY/edit?usp=sharing" as string | null,

  /** The city photo is a low-resolution placeholder. Replace the files in /public/images, or change the paths. */
  portrait: { src: "/images/portrait.webp", width: 960, height: 960, alt: "Portrait of Vladyslav" },
  cityPhoto: { src: "/images/riga.webp", width: 1320, height: 492, alt: "Riga skyline with a church spire at dusk" },

  location: "Riga, Latvia",
  languages: [
    { code: "EN", name: "English", level: "Intermediate" },
    { code: "UA", name: "Ukrainian", level: "Native" },
    { code: "RU", name: "Russian", level: "Bilingual" },
    { code: "LV", name: "Latvian", level: "Beginner" },
  ],

  stats: [
    { icon: "briefcase", value: "6+", label: "Years of experience" },
    { icon: "users", value: "200K+", label: "Active users reached" },
    { icon: "rocket", value: String(appWork.flatMap(({ apps }) => apps).length), label: "Projects delivered" },
    { icon: "trophy", value: "2 years", label: "Mentoring experience" },
  ],
} as const satisfies Record<string, unknown>;

export type StatIcon = (typeof profile.stats)[number]["icon"];
