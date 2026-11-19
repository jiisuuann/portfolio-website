import Link from "next/link";
import type { Project } from "@/content/projects";
import { PortfolioPages } from "./portfolio-pages";
import { ProjectIntroduction } from "./project-introduction";
export function PortfolioDetail({ item, returnHref, returnLabel }: { item: Project; returnHref: string; returnLabel: string }) {
  return <main id="main" className="site-shell project-page">
    <ProjectIntroduction project={item} />
    <PortfolioPages project={item} />
    <nav className="project-return" aria-label={`${returnLabel} navigation`}><Link href={returnHref}>{returnLabel}</Link></nav>
  </main>;
}
