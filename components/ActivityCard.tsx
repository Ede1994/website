import Link from "next/link";
import type { Activity } from "@/data/activities";

export default function ActivityCard({ activity, headingLevel = 3 }: { activity: Activity; headingLevel?: 3 | 4 }) {
  const Heading = headingLevel === 4 ? "h4" : "h3";
  return (
    <Link href={`/activities/${activity.slug}`} className={`activity-card${activity.outcome ? " activity-card--highlight" : ""}`}>
      <div className="activity-meta">
        <span>{activity.category}</span>
        {activity.year && <span>{activity.year}</span>}
      </div>
      {activity.outcome && <span className="result-badge">{activity.outcome}</span>}
      <Heading>{activity.title}</Heading>
      <p>{activity.summary}</p>
      <div className="activity-footer">
        <span>{activity.location}</span>
        <span className="text-link">Read the story</span>
      </div>
    </Link>
  );
}
