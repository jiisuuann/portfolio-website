import { DisciplineIcon } from "./icons";
const disciplines = [
  { title: "Creative", graphic: "brand", slogan: "Shaping ideas into tangible experiences" },
  { title: "Analytics", graphic: "product", slogan: "Turning signals into direction" },
  { title: "Strategy", graphic: "strategy", slogan: "Connecting insight to action" },
];
export function Disciplines() {
  return (
    <section className="disciplines" aria-labelledby="disciplines-title">
      <h2 id="disciplines-title">Across Disciplines</h2>
      <div className="shared-grid">
        {disciplines.map((item) => (
          <article className="discipline" key={item.title}>
            <DisciplineIcon type={item.graphic} />
            <h3>{item.title}</h3>
            <p>{item.slogan}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
