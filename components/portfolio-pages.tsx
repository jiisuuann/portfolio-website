import { ProtectedImage } from "./protected-image";
import type { Project } from "@/content/projects";
export function PortfolioPages({ project }: { project: Project }) {
  return (
    <div className="portfolio-pages">
      {project.pages.map((page, index) => (
        <ProtectedImage
          key={page.sourcePage}
          src={page.src}
          alt={`${project.title} — original portfolio page ${page.sourcePage}`}
          width={page.width}
          height={page.height}
          sizes="(min-width:1600px) 1472px, 94vw"
          loading={index === 0 ? "eager" : "lazy"}
          fetchPriority={index === 0 ? "high" : "auto"}
          data-source-page={page.sourcePage}
        />
      ))}
    </div>
  );
}
