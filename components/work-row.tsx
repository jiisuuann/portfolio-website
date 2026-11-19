import { ProtectedImage } from "./protected-image";
import Link from "next/link";
import type { Work } from "@/content/work";
export function WorkRow({ item }: { item: Work }) {
  return <Link href={`/work/${item.slug}`} className="work-row shared-grid" aria-labelledby={`work-${item.slug}`}>
    <div className="work-row-copy">
      <h2 id={`work-${item.slug}`}>{item.title}</h2>
      <dl>
        {[["Category", item.category], ["Role", item.role], ["Period", item.duration]].filter(([, value]) => value).map(([label, value]) =>
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        )}
      </dl>
      <span className="work-row-details">View Details</span>
    </div>
    <div className="work-row-images">
      {item.previews.map((page) => <ProtectedImage key={page.src} src={page.src} alt={page.alt} width={page.width} height={page.height} sizes="(min-width:761px) 30vw, 45vw" />)}
    </div>
  </Link>;
}
