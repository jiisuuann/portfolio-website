import pageManifest from "./project-pages.json";
import additionalPages from "./additional-pages.json";
export type PortfolioPage = {
  src: string;
  width: number;
  height: number;
  sourcePage: number;
};
export type Project = {
  slug: string;
  title: string;
  year: string;
  tags: string[];
  description: string;
  category: string;
  duration: string;
  role: string;
  contribution: string;
  coverAlt: string;
  coverFit?: "contain";
  pages: PortfolioPage[];
};
const pages = (slug: string) =>
  [...pageManifest, ...additionalPages].find((project) => project.slug === slug)!.pages;
// Descriptions are the original project overview text, not rewritten summaries.
export const projects: Project[] = [
  {
    slug: "clucid",
    title: "Clucid",
    year: "2025–26",
    tags: [],
    // Category: portfolio p.3; remaining metadata: p.19.
    category: "Product Management & Strategy",
    duration: "Aug 2025 – Sep 2025 / Feb 2026 – Present",
    role: "Team Lead & PM",
    contribution: "60%",
    description:
      "Clucid is an AI (LLM)-powered terminology discovery service designed to bridge communication gaps between IT and business professionals.",
    coverAlt:
      "Clucid’s terminology search interface on a laptop, with floating keyword cards.",
    pages: pages("clucid"),
  },
  {
    slug: "plort",
    title: "Plort",
    year: "2024",
    tags: [],
    // Category: portfolio p.3; remaining metadata: p.25.
    category: "Product Strategy & Design",
    duration: "Mar 2024 – Dec 2024",
    role: "PM & Designer",
    contribution: "100%",
    description:
      "Plort, a combination of Plant and Port, is an object-based project that reimagines the relationship-building experience between people and their companion plants.",
    coverAlt:
      "Plort’s off-white plant communication objects: a circular platform, a sensor, and a handheld device with coral accents.",
    pages: pages("plort"),
  },
  {
    slug: "planty",
    title: "Planty",
    year: "2024",
    tags: [],
    // Category: portfolio p.3; remaining metadata: p.32.
    category: "Brand Strategy & Design",
    duration: "Mar 2024 – Jun 2024",
    role: "PM & Designer",
    contribution: "80%",
    description:
      "Planty is a fictional gardening lifestyle brand that brings small plants into everyday life to create a more lively and enjoyable routine.",
    coverAlt:
      "Planty’s green and yellow gardening posters displayed outdoors among climbing plants.",
    pages: pages("planty"),
  },
  {
    slug: "custom-code", title: "Custom;Code", year: "2024", tags: [],
    category: "Product Management & Design", duration: "Mar 2024 – Jun 2024",
    role: "PM & Designer", contribution: "100%",
    description: "Custom;Code is an AI-powered custom design campaign that extends the brand value of RE;CODE, Kolon FnC’s upcycling-conscious fashion brand, through a socially meaningful and sustainable experience.",
    coverAlt: "Custom;Code — original portfolio page 38", coverFit: "contain", pages: pages("custom-code"),
  },
  {
    slug: "load", title: "LOAD", year: "2026", tags: [],
    category: "Product Management & Strategy", duration: "Sep 2026 – Oct 2026", role: "PM", contribution: "",
    // Metadata and overview supplied/approved by the user in the final content update.
    description: "LOAD is a PBV-based moving service concept designed for one-person households and small-scale moves, addressing the gap between full-service moving and self-moving through a more flexible, efficient experience.",
    coverAlt: "LOAD — Kia PBV preview, original PDF page 2", coverFit: "contain", pages: pages("load"),
  },
];
export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
