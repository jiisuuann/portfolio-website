import manifest from "./additional-pages.json";
import type { Project } from "./projects";
import { workThumbnails, type WorkThumbnail } from "./work-thumbnails";
export type Work = Project & { previews: [WorkThumbnail, WorkThumbnail] };
const workPages = (slug: string) => manifest.find((item) => item.slug === slug)!;
const previews = (slug: string) => workThumbnails[slug];
// Metadata and original overview wording: portfolio pages 5, 12, 15.
// Index previews use user-supplied thumbnails; detail sequences stay unchanged.
export const work: Work[] = [
  {
    slug: "the-watermelon", title: "the.WATERMELON", year: "", tags: [],
    category: "Internship", role: "Content Strategy Intern", duration: "Aug 2023 – Feb 2024", contribution: "",
    description: "As a Content Strategy Intern at a brand consulting & marketing agency, planned B2B content informed by brand strategy and insight research and contributed to multiple brand communication projects.",
    coverAlt: "", pages: workPages("the-watermelon").pages, previews: previews("the-watermelon"),
  },
  {
    slug: "jjeomnet", title: "JJeomNet", year: "", tags: [],
    category: "Activity & Leadership", role: "Strategy Lead", duration: "May 2025 – Present", contribution: "",
    description: "Served as Strategy Lead for JJeomNet, a nationwide university IT community, shaping the early brand and community direction while supporting member engagement and activities.",
    coverAlt: "", pages: workPages("jjeomnet").pages, previews: previews("jjeomnet"),
  },
  {
    slug: "9oormthon-univ", title: "9oormthonUNIV", year: "", tags: [],
    category: "Activity & Leadership", role: "University Representative", duration: "Feb 2025 – Nov 2025", contribution: "",
    description: "Represented Korea National University of Arts in the nationwide IT community 9oormthon UNIV, leading a campus team with cross-university projects and activities.",
    coverAlt: "", pages: workPages("9oormthon-univ").pages, previews: previews("9oormthon-univ"),
  },
];
export const getWork = (slug: string) => work.find((item) => item.slug === slug);
