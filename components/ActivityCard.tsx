import Link from "next/link";
import type { Activity } from "@/data/activities";

export default function ActivityCard({ activity }: { activity: Activity }) {
  return (
    <Link href={`/activities/${activity.slug}`} className={`activity-card${activity.outcome ? " activity-card--highlight" : ""}`}>
      <div className="activity-meta">
        <span>{activity.category}</span>
        {activity.year && <span>{activity.year}</span>}
      </div>
      {activity.outcome && <span className="result-badge">{activity.outcome}</span>}
      <h3>{activity.title}</h3>
      <p>{activity.summary}</p>
      <div className="activity-footer">
        <span>{activity.location}</span>
        <span className="text-link">Read the story</span>
      </div>
    </Link>
  );
}
