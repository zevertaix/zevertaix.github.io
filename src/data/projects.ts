import type { Editable } from "@/lib/content";

export type Screenshot = { src: string; width: number; height: number; alt: string };

export type Project = {
  /** Used in the URL: /projects/<slug>/ */
  slug: string;
  title: string;
  emoji: string;
  /** Shown on the card and the project page, e.g. "In development". */
  status?: string;
  /** One line, for cards and search results. */
  summary: string;
  /** Illustration in /public, drawn on a 1200 x 800 canvas. */
  cover: string;
  coverAlt: string;
  /** Empty lists below are left out of the page. */
  description: Editable[];
  technologies: Editable[];
  role: Editable[];
  architecture: Editable[];
  challenges: Editable[];
  results: Editable[];
  /** Files in /public/images/projects. Leave empty until you have real ones. */
  screenshots: Screenshot[];
  links: { label: string; url: string }[];
};

export const projects: Project[] = [
  {
    slug: "kyiv-metro-simulator",
    title: "Kyiv Metro Simulator",
    emoji: "🚇",
    status: "In development",
    summary: "Realistic 3D metro driver simulator in Godot 4.",
    cover: "/images/projects/kyiv-metro-simulator.svg",
    coverAlt: "Illustration of a metro train arriving through a tunnel",
    description: [
      "A 3D simulator that puts you in the driver's seat of a Kyiv Metro train, built with the Godot engine.",
    ],
    technologies: ["Godot 4"],
    role: [],
    architecture: [],
    challenges: [],
    results: [],
    screenshots: [],
    links: [],
  },
];
