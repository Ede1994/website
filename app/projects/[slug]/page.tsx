import Link from "next/link";
import { notFound } from "next/navigation";
import DetailLayout from "@/components/DetailLayout";
import ResourceLinks from "@/components/ResourceLinks";
import { featured } from "@/data/projects";
import { links } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;
export function generateStaticParams() { return featured.map((project) => ({ slug: project.name })); }

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = featured.find((item) => item.name === slug);
  if (!project) return {};
  return pageMetadata(project.title, project.description, `/projects/${project.name}`);
}

export default async function ProjectDetail({ params }: Props) {
  const { slug } = await params;
  const project = featured.find((item) => item.name === slug);
  if (!project) notFound();
  return (
    <DetailLayout>
      <article>
        <Link className="back-link" href="/#projects">All selected work</Link>
        <p className="section-eyebrow">{project.category}</p>
        <h1>{project.title}</h1>
        <p className="detail-lead">{project.description}</p>
        <div className="project-tags">{project.languages.map((language) => <span className="tag" key={language}>{language}</span>)}</div>
        <div className="detail-story">{project.details.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        <ResourceLinks resources={project.resources} />
        <div className="detail-contact"><h2>Interested in this work?</h2><p>Get in touch to discuss the project or a related collaboration.</p><a className="btn btn--primary" href={links.email.url}>Contact Eric</a></div>
      </article>
    </DetailLayout>
  );
}
