import type { Locale } from "./types";
export const defaultLocale: Locale = "en";
export const pageIntroductions = {
  projects: {
    title: "Projects",
    description:
      "A collection of projects connecting design, research, strategy, and data analytics to address complex challenges and create meaningful outcomes.",
  },
  articles: {
    title: "Articles",
    description:
      "A selection of published articles examining industry shifts, brand strategies, and evolving marketing practices through research and analysis.",
  },
} as const;
export const navigation = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Work", href: "/work" },
  { label: "Articles", href: "/articles" },
  { label: "About", href: "/about" },
] as const;
// Only set after a separate public-safe document has been supplied/approved.
export const publicResume: { href: string } | null = null;
