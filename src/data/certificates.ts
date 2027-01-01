export type Education = { school: string; degree: string; field: string; period: string };

export const education: Education[] = [
  {
    school: "Taras Shevchenko National University of Kyiv",
    degree: "Master's",
    field: "Earth Sciences / Meteorology",
    period: "2023 – 2025",
  },
  {
    school: "Uzhhorod National University",
    degree: "Bachelor's",
    field: "Geography / Secondary Education",
    period: "2019 – 2023",
  },
];

export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  /** File in /public/images/certificates, e.g. "/images/certificates/example.webp" */
  image?: string;
  verifyUrl?: string;
};

/**
 * Newest first. Images look best at 1252 x 662. Add only certificates you hold. Example:
 *
 * {
 *   title: "Certificate title",
 *   issuer: "Issuing organization",
 *   date: "May 2025",
 *   image: "/images/certificates/example.webp",
 *   verifyUrl: "https://...",
 * },
 */
export const certificates: Certificate[] = [
  {
    title: "Harness Engineering with Claude and Claude Code",
    issuer: "Udacity",
    date: "December 17, 2026",
    image: "/images/certificates/harness-engineering.webp",
    verifyUrl: "https://www.udacity.com/certificate/e/fc34b6de-8d2c-4de2-bbc4-716b89a4ae2d",
  },
  {
    title: "Bounded Autonomy and Guardrails with Claude and Claude Code",
    issuer: "Udacity",
    date: "December 14, 2026",
    image: "/images/certificates/bounded-autonomy.webp",
    verifyUrl: "https://www.udacity.com/certificate/e/5206c1d9-463c-4f82-bd8f-6a823abf3bc0",
  },
];

/** Empty frames shown while the list above is empty and profile.showPlaceholders is on. */
export const certificatePlaceholders = 3;
