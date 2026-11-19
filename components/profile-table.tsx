import type { ProfileEntry } from "@/content/types";
export function ProfileTable({
  title,
  entries,
}: {
  title: string;
  entries: ProfileEntry[];
}) {
  const id = title.toLowerCase().replaceAll(" ", "-");
  return (
    <section className="profile-section" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <div className="profile-table">
        {entries.map((entry) => (
          <div className="profile-row" key={entry.organization}>
            <p>{entry.organization}</p>
            <p>{entry.role}</p>
            <p className="entry-dates">{entry.dates}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
