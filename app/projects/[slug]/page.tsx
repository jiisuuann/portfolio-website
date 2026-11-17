import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/content/projects";
import { ProjectImage } from "@/components/project-image";
import { ProjectCard } from "@/components/project-card";
import { ArrowIcon } from "@/components/icons";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project
    ? { title: project.title, description: project.description }
    : { title: "Project not found" };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const others = projects.filter((item) => item.slug !== project.slug);
  return (
    <main
      id="main"
      className={`site-shell project-page project-page--${project.slug}`}
    >
      <div className="project-back">
        <Link href="/#work">
          <span aria-hidden="true">←</span> All work
        </Link>
        <span className="muted">
          {String(projects.indexOf(project) + 1).padStart(2, "0")} / 03
        </span>
      </div>
      <section
        className="project-intro shared-grid"
        aria-labelledby="project-title"
      >
        <div>
          <p className="eyebrow">{project.categories.join(" / ")}</p>
          <h1 id="project-title">{project.title}</h1>
          <p className="project-subtitle">{project.subtitle}</p>
        </div>
        <div className="project-summary">
          <p className="project-description">{project.description}</p>
          {project.note && <p className="project-note">{project.note}</p>}
          <dl className="project-facts">
            <div>
              <dt>Duration</dt>
              <dd>{project.duration}</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Contribution</dt>
              <dd>{project.contribution}</dd>
            </div>
          </dl>
        </div>
      </section>
      <ProjectImage
        slug={project.slug}
        image={{
          name: "hero",
          alt: project.coverAlt,
          caption: `${project.title} / ${project.year}`,
        }}
        priority
      />
      {project.sections.map((section) => (
        <section
          className="case-section"
          key={section.number}
          aria-labelledby={`section-${section.number}`}
        >
          <div className="case-section-intro shared-grid">
            <p className="case-section-label">
              <span>({section.number})</span>
              {section.label}
            </p>
            <div className="case-section-copy">
              <h2 id={`section-${section.number}`}>{section.title}</h2>
              <p>{section.body}</p>
            </div>
          </div>
          <div className="case-gallery">
            {section.images.map((image) => (
              <ProjectImage
                key={image.name}
                slug={project.slug}
                image={image}
              />
            ))}
          </div>
        </section>
      ))}
      <section className="more-projects" aria-labelledby="more-title">
        <div className="section-heading">
          <h2 id="more-title">More selected work</h2>
          <Link className="text-link" href="/#work">
            All projects <ArrowIcon className="size-4" />
          </Link>
        </div>
        <div className="shared-grid">
          {others.map((item) => (
            <ProjectCard
              key={item.slug}
              project={item}
              index={projects.indexOf(item)}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
