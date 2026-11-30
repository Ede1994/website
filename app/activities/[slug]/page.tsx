import Link from "next/link";
import { notFound } from "next/navigation";
import DetailLayout from "@/components/DetailLayout";
import ResourceLinks from "@/components/ResourceLinks";
import MediaGallery from "@/components/MediaGallery";
import { activities } from "@/data/activities";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;
export function generateStaticParams() { return activities.map((activity) => ({ slug: activity.slug })); }

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const activity = activities.find((item) => item.slug === slug);
  if (!activity) return {};
  return pageMetadata(activity.title, activity.summary, `/activities/${activity.slug}`);
}

export default async function ActivityDetail({ params }: Props) {
  const { slug } = await params;
  const activity = activities.find((item) => item.slug === slug);
  if (!activity) notFound();
  return (
    <DetailLayout>
      <article>
        <Link className="back-link" href="/activities">All hackathons & challenges</Link>
        <p className="section-eyebrow">{activity.category}{activity.year && ` · ${activity.year}`}</p>
        <h1>{activity.title}</h1>
        <p className="detail-lead">{activity.summary}</p>
        <dl className="detail-facts"><div><dt>Location</dt><dd>{activity.location}</dd></div><div><dt>My role</dt><dd>{activity.role}</dd></div>{activity.outcome && <div><dt>Result</dt><dd>{activity.outcome}</dd></div>}</dl>
        <div className="detail-story">{activity.story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        <div className="project-tags">{activity.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
        <ResourceLinks resources={activity.resources} />
        {activity.projectSlug && <Link className="section-link" href={`/projects/${activity.projectSlug}`}>Explore the project</Link>}
        <MediaGallery media={activity.media} />
      </article>
    </DetailLayout>
  );
}
