import Link from "next/link";
import { education } from "@/content/education";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";
import { ProfileTable } from "@/components/profile-table";
import { ProjectCard } from "@/components/project-card";
import { Disciplines } from "@/components/disciplines";
import { ProfileIntroduction } from "@/components/profile-introduction";
export default function Home() {
  return (
    <main id="main" className="site-shell home-page">
      <ProfileIntroduction />
      <ProfileTable title="Education" entries={education} />
      <ProfileTable title="Work Experience" entries={experience} />
      <section className="work-section" aria-labelledby="work-title">
        <div className="section-heading">
          <h2 id="work-title">Selected Work</h2>
          <Link href="/projects">Projects</Link>
        </div>
        <div className="shared-grid project-grid">
          {projects.slice(0, 3).map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
      <Disciplines />
    </main>
  );
}
