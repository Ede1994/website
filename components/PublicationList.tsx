import type { Publication } from "@/data/research";
import ResourceLinks from "./ResourceLinks";

export default function PublicationList({ items }: { items: readonly Publication[] }) {
  return (
    <ol className="publication-list">
      {items.map((publication) => (
        <li key={publication.id}>
          <p className="entry-meta">{publication.year} · {publication.venue} · {publication.kind}</p>
          <h3>{publication.title}</h3>
          <p>{publication.summary}</p>
          <ResourceLinks resources={publication.resources} />
        </li>
      ))}
    </ol>
  );
}
