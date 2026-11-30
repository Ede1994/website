import Link from "next/link";
import DetailLayout from "@/components/DetailLayout";
import ActivitySections from "@/components/ActivitySections";
import { activities } from "@/data/activities";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Hackathons & challenges", "Healthcare hackathons, medical imaging challenges, and community events with Eric Einspänner.", "/activities");

export default function Activities() {
  return (
    <DetailLayout>
      <Link className="back-link" href="/#activities">Back to the overview</Link>
      <p className="section-eyebrow">Building together</p>
      <h1>Hackathons & challenges</h1>
      <p className="detail-lead">Clinical problems, new ideas, and teams that enjoy making things work. A selection of challenges I&apos;ve joined and events I help bring to life.</p>
      <p className="activity-sort-note">Grouped by type, newest years first.</p>
      <ActivitySections items={activities} idPrefix="events" />
    </DetailLayout>
  );
}
