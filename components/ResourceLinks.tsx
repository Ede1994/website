import Link from "next/link";
import type { Resource } from "@/data/content";

export default function ResourceLinks({ resources }: { resources: readonly Resource[] }) {
  if (!resources.length) return null;
  return (
    <ul className="resource-links">
      {resources.map((resource) => (
        <li key={resource.url}>
          {resource.url.startsWith("/") ? (
            <Link href={resource.url}>{resource.label}</Link>
          ) : (
            <a href={resource.url} target="_blank" rel="noopener noreferrer">{resource.label}</a>
          )}
        </li>
      ))}
    </ul>
  );
}
