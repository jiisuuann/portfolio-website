import type { Metadata } from "next";
import { work } from "@/content/work";
import { WorkRow } from "@/components/work-row";
import { IndexIntroduction } from "@/components/index-introduction";
export const metadata: Metadata = { title: "Work" };
export default function Work() {
  return <main id="main" className="site-shell index-page">
    <IndexIntroduction title="Work" />
    <div className="work-list">{work.map((item) => <WorkRow key={item.slug} item={item} />)}</div>
  </main>;
}
