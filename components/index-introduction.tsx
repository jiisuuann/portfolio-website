export function IndexIntroduction({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <header className="index-introduction">
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </header>
  );
}
