import { disciplines } from "@/content/profile";
import { DisciplineIcon } from "./icons";

export function Disciplines() {
  return (
    <section className="disciplines" aria-labelledby="disciplines-title">
      <div className="section-heading">
        <h2 id="disciplines-title">Across disciplines</h2>
        <span className="muted">From understanding to expression</span>
      </div>
      <div className="shared-grid">
        {disciplines.map((item) => (
          <article key={item.id} className="discipline">
            <div className="discipline-graphic">
              <span className="small-label">({item.number})</span>
              <DisciplineIcon type={item.id} />
            </div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <span className="discipline-detail">{item.detail}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
