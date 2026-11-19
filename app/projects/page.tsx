import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { ProjectCard } from "@/components/project-card";
import { IndexIntroduction } from "@/components/index-introduction";
import { pageIntroductions } from "@/content/site";
export const metadata: Metadata = { title: pageIntroductions.projects.title };
export default function Projects() {
  return (
    <main id="main" className="site-shell index-page">
      <IndexIntroduction {...pageIntroductions.projects} />
      <div className="shared-grid project-grid">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} eager />
        ))}
      </div>
    </main>
  );
}
