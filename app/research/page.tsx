import Link from "next/link";
import DetailLayout from "@/components/DetailLayout";
import PublicationList from "@/components/PublicationList";
import ContributionList from "@/components/ContributionList";
import { publications, contributions } from "@/data/research";
import { links } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Research, talks & teaching", "Selected publications, conference talks, workshops, and session moderation by Eric Einspänner.", "/research");

export default function Research() {
  return (
    <DetailLayout>
      <Link className="back-link" href="/#research">Back to the overview</Link>
      <p className="section-eyebrow">Clinical AI · Medical physics · Neuroimaging</p>
      <h1>Research, talks & teaching</h1>
      <p className="detail-lead">I work at the intersection of medical imaging, clinical AI, and software. Sharing research and teaching practical skills are part of that work.</p>
      <section aria-labelledby="publications-title"><h2 id="publications-title">Selected publications</h2><PublicationList items={publications} /><a className="section-link" href={links.scholar.url} target="_blank" rel="noopener noreferrer">Full publication profile on Google Scholar</a></section>
      <section aria-labelledby="talks-title"><h2 id="talks-title">Talks, workshops & moderated sessions</h2><ContributionList items={contributions} showMedia /></section>
      <section className="detail-contact" aria-labelledby="teaching-title"><h2 id="teaching-title">Practical learning for medical students & researchers</h2><p>I supervise the Neuroradiology Python Bootcamp, connecting programming, medical image analysis, and AI through hands-on learning resources.</p><Link className="section-link" href="/projects/python-bootcamp">Explore the teaching project</Link></section>
    </DetailLayout>
  );
}
