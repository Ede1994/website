import type { Contribution } from "@/data/research";
import ResourceLinks from "./ResourceLinks";
import MediaGallery from "./MediaGallery";

export default function ContributionList({ items, showMedia = false }: { items: readonly Contribution[]; showMedia?: boolean }) {
  return (
    <ol className="contribution-list">
      {items.map((item) => (
        <li key={item.id}>
          <div className="contribution-date"><span>{item.year}</span><span className="role-label">{item.role}</span></div>
          <div>
            <h3>{item.title}</h3>
            <p>{item.event} · {item.location}</p>
            <ResourceLinks resources={item.resources} />
            {showMedia && item.media && <MediaGallery media={item.media} />}
          </div>
        </li>
      ))}
    </ol>
  );
}
