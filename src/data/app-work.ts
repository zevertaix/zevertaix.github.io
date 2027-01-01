export type AppWork = {
  title: string;
  /** Client name is confidential. Keep names out of the title and description. */
  nda?: boolean;
  description: string;
  technologies: string[];
};

/** Apps from the CV, newest year first. Shown on /projects below the featured projects. */
export const appWork: { year: string; apps: AppWork[] }[] = [
  {
    year: "2026",
    apps: [
      { title: "Health insurance platform", nda: true, description: "Access to insurance services, medical coverage information and healthcare benefits. The mobile app is being moved from native iOS and Android to React Native.", technologies: ["React Native", "React", "Monorepo", "Agentic harness", "CI/CD", "GitHub"] },
    ],
  },
  {
    year: "2025",
    apps: [
      { title: "JayApp", description: "A medical platform that connects psychotherapists and young people. Therapists set up interview sessions to understand a student's feelings and mood.", technologies: ["Expo", "EAS", "CI/CD", "GitLab"] },
      { title: "Einfach Backen", description: "A recipe platform where people upload recipes, comment on them and rate them.", technologies: ["Expo", "EAS", "Reanimated", "CI/CD", "GitLab"] },
      { title: "Flower and gift shop", nda: true, description: "An e-commerce app for premium flower arrangements and gifts, with browsing, payments and order management.", technologies: ["React Native", "Expo", "CI/CD", "GitHub Actions"] },
    ],
  },
  {
    year: "2024",
    apps: [
      { title: "AI chatbot library", nda: true, description: "A dedicated library that brings an AI chatbot into React Native apps.", technologies: ["React Native"] },
      { title: "Papaya", description: "A full-featured product for the transportation industry.", technologies: ["React Native"] },
      { title: "Water sports streaming", nda: true, description: "A platform for watching water sports events live and on demand.", technologies: ["Expo", "EAS", "Skia", "TypeScript", "GraphQL"] },
      { title: "WAudio", description: "A fitness app for listening to a course together with radio or music from your favorite services.", technologies: ["React Native", "TypeScript", "GraphQL"] },
      { title: "Medical billing", nda: true, description: "Medical software that handles billing with generative AI.", technologies: ["React Native", "TypeScript", "GraphQL"] },
    ],
  },
  {
    year: "2023",
    apps: [
      { title: "Vidby", description: "AI translation and video subtitling, including translation for Google Meet, Microsoft Teams and Zoom meetings.", technologies: ["React Native", "JavaScript", "REST API", "WebView"] },
      { title: "Centre of Excellence", description: "A distance learning centre with hundreds of accredited online courses for home study.", technologies: ["React Native", "TypeScript", "REST API"] },
      { title: "QPaws", description: "A journal for dog owners that records activity, training and health data.", technologies: ["React Native", "TypeScript", "REST API"] },
      { title: "Nature multimedia", nda: true, description: "Live nature cams, wildlife photography and educational films for a philanthropic organization.", technologies: ["React Native", "JavaScript", "PropTypes", "GraphQL"] },
      { title: "Dojo", description: "An app for running a martial arts school, with separate features for students and trainers.", technologies: ["React Native", "Expo", "TypeScript", "Redux", "GraphQL", "pnpm"] },
      { title: "YouGiver", description: "A marketplace for communicating through gifts, opened from a personal link that works across social media and apps.", technologies: ["React Native", "JavaScript"] },
      { title: "TubeSense", description: "Temperature monitoring that protects biological samples and sensitive medicines during transport and storage.", technologies: ["React Native", "TypeScript"] },
    ],
  },
  {
    year: "2022",
    apps: [
      { title: "DoorTablet", description: "A seat booking app. Choose a date in a custom agenda, find a free space and book it.", technologies: ["React Native", "TypeScript"] },
      { title: "ECG monitoring", nda: true, description: "A health monitoring app with a live ECG chart.", technologies: ["React Native", "TypeScript"] },
      { title: "Small business payments", nda: true, description: "A platform where small businesses take payments, manage processes and track statistics.", technologies: ["React Native", "JavaScript", "Firebase", "Redux", "CodePush"] },
    ],
  },
  {
    year: "2021",
    apps: [
      { title: "Kindergarten management", nda: true, description: "Two apps: parents manage their child's attendance, details and contracts, and staff handle pick-ups, attendance and diaries.", technologies: ["React Native", "TypeScript"] },
      { title: "Railroad work briefings", nda: true, description: "An app for creating, approving and declining work briefings, with subscriptions and notifications.", technologies: ["React Native", "TypeScript"] },
      { title: "Audiobook player", nda: true, description: "An app for managing and listening to audiobooks.", technologies: ["React Native"] },
    ],
  },
  {
    year: "2020",
    apps: [
      { title: "Coffee shop orders", nda: true, description: "Customize and pay for a coffee in the app, then collect it by order number.", technologies: ["React Native", "JavaScript"] },
      { title: "City scooters", nda: true, description: "Scan a scooter, pay and start riding, then finish the trip in one tap.", technologies: ["React Native", "JavaScript"] },
    ],
  },
];
