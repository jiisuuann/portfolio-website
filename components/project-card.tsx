import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { ArrowIcon } from "./icons";

export function ProjectCard({
  project,
  index = 0,
  eager = false,
}: {
  project: Project;
  index?: number;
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
        <div className={`project-cover project-cover--${project.slug}`}>
          <Image
            src={`/projects/${project.slug}/cover.webp`}
            alt={project.coverAlt}
            fill
            sizes="(min-width: 1600px) 480px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            loading={eager ? "eager" : "lazy"}
          />
          <div className="project-preview">
            <span className="preview-index">
              0{index + 1} / Selected project
            </span>
            <p id={`preview-${project.slug}`}>{project.description}</p>
            <span className="preview-cta">
              Explore project <ArrowIcon className="size-5" />
            </span>
          </div>
          <span className="cover-arrow" aria-hidden="true">
            <ArrowIcon className="size-5" />
          </span>
        </div>
        <div className="project-caption">
          <h3 id={`title-${project.slug}`}>{project.title}</h3>
          <span className="project-year">{project.year}</span>
        </div>
        <p className="project-categories">{project.categories.join(" / ")}</p>
        <p className="touch-description">{project.subtitle}</p>
      </Link>
    </article>
  );
}
