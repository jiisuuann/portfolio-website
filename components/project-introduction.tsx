import type { Project } from "@/content/projects";

export function ProjectIntroduction({ project }: { project: Project }) {
  return (
    <section
      className="project-introduction shared-grid"
      aria-labelledby="project-title"
    >
      <h1 id="project-title">{project.title}</h1>
      <div className="project-introduction-copy">
        {project.description && <p className="project-description">{project.description}</p>}
        {[project.category, project.duration, project.role, project.contribution].some(Boolean) && <dl className="project-metadata">
          {[
            ["Category", project.category],
            ["Duration", project.duration],
            ["Role", project.role],
            ["Contribution", project.contribution],
          ].filter(([, value]) => value).map(([label, value]) => (
            <div key={label} className={label === "Category" ? "project-category" : undefined}>
              <dt>{label}</dt><dd>{value}</dd>
            </div>
          ))}
        </dl>}
      </div>
    </section>
  );
}
