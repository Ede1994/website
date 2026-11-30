import type { Activity } from "@/data/activities";
import { groupActivitiesByYear } from "@/lib/activities";
import ActivityCard from "./ActivityCard";

const sections = [
  { id: "challenges", title: "Challenges", categories: ["Challenge", "Summer school"], description: "Competitions, team challenges, and summer school projects." },
  { id: "hackathons", title: "Hackathons", categories: ["Hackathon"], description: "Healthcare prototypes and events I participate in or help organise." },
];

export default function ActivitySections({ items, idPrefix }: { items: readonly Activity[]; idPrefix: string }) {
  return (
    <div className="activity-sections">
      {sections.map((section) => {
        const groups = groupActivitiesByYear(items.filter((item) => section.categories.includes(item.category)));
        if (!groups.length) return null;
        return (
          <section key={section.id} aria-labelledby={`${idPrefix}-${section.id}`}>
            <h2 className="activity-section-title" id={`${idPrefix}-${section.id}`}>{section.title}</h2>
            <p className="section-subtitle">{section.description}</p>
            {groups.map((group) => (
              <section className="activity-year-group" key={group.year ?? "undated"} aria-labelledby={`${idPrefix}-${section.id}-${group.year ?? "undated"}`}>
                <h3 className="activity-year" id={`${idPrefix}-${section.id}-${group.year ?? "undated"}`}>{group.year ?? "Year to be confirmed"}</h3>
                <div className="activity-grid">{group.items.map((activity) => <ActivityCard key={activity.slug} activity={activity} headingLevel={4} />)}</div>
              </section>
            ))}
          </section>
        );
      })}
    </div>
  );
}
