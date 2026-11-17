import { projects, parseCategory } from "@/content/projects";
import { profile } from "@/content/profile";
import { ProjectCard } from "@/components/project-card";
import { Disciplines } from "@/components/disciplines";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const selected = parseCategory((await searchParams).category);
  const filtered =
    selected === "All work"
      ? projects
      : projects.filter((project) => project.categories.includes(selected));
  return (
    <main id="main" className="site-shell">
      <section className="home-intro shared-grid" aria-labelledby="intro-title">
        <div className="intro-title">
          <p className="eyebrow">Jisu An / Research, strategy & design</p>
          <h1 id="intro-title">
            Turning insights into
            <br />
            <span>meaningful experiences.</span>
          </h1>
        </div>
        <div className="intro-aside">
          <span className="small-cross" aria-hidden="true">
            +
          </span>
          <p>{profile.focus}</p>
        </div>
      </section>
      <section id="work" className="work-section" aria-labelledby="work-title">
        <div className="section-heading work-heading">
          <h2 id="work-title">
            {selected === "All work" ? "Selected work" : `${selected} work`}{" "}
            <span className="work-count">
              ({String(filtered.length).padStart(2, "0")})
            </span>
          </h2>
          <span className="muted">2024—2026</span>
        </div>
        <div className="shared-grid project-grid">
          {filtered.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={projects.indexOf(project)}
              eager
            />
          ))}
        </div>
      </section>
      <Disciplines />
    </main>
  );
}
