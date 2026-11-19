import { ProtectedImage } from "./protected-image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { ArrowIcon } from "./icons";
export function ProjectCard({
  project,
  eager = false,
}: {
  project: Project;
  eager?: boolean;
}) {
  return (
    <article className="project-card">
      <Link
        href={`/projects/${project.slug}`}
        className="project-link"
        aria-labelledby={`title-${project.slug}`}
        aria-describedby={`preview-${project.slug}`}
      >
        <div className="project-cover">
          <ProtectedImage
            src={`/projects/${project.slug}/cover.webp`}
            alt={project.coverAlt}
            style={project.coverFit ? { objectFit: project.coverFit } : undefined}
            fill
            sizes="(min-width:1600px) 480px, (min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
            loading={eager ? "eager" : "lazy"}
          />
          <div className="project-preview">
            <p id={`preview-${project.slug}`}>{project.description}</p>
            <ArrowIcon className="size-5" />
          </div>
        </div>
        <div className="project-caption">
          <h3 id={`title-${project.slug}`}>{project.title}</h3>
          <span>{project.year}</span>
        </div>
      </Link>
    </article>
  );
}
