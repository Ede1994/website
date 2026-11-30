import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import NavDock from "@/components/NavDock";
import Particles from "@/components/Particles";
import Reveal from "@/components/Reveal";
import LocalClock from "@/components/LocalClock";
import FloatingFlag from "@/components/FloatingFlag";
import TechStack from "@/components/TechStack";
import PlacesMap from "@/components/PlacesMap";
import ActivityCard from "@/components/ActivityCard";
import PublicationList from "@/components/PublicationList";
import ContributionList from "@/components/ContributionList";
import Stats from "@/components/Stats";
import { featured, other } from "@/data/projects";
import { activities } from "@/data/activities";
import { publications, contributions } from "@/data/research";
import { community } from "@/data/community";
import { SITE_URL, links, profileLinkKeys, site, skills, type LinkKey } from "@/data/site";

const external = (key: LinkKey) => key === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" };

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: SITE_URL,
    image: `${SITE_URL}/profile.jpg`,
    jobTitle: "Research Group Leader, Clinical AI in Medical Imaging",
    worksFor: { "@type": "Organization", name: site.workplace },
    address: { "@type": "PostalAddress", addressLocality: "Magdeburg", addressCountry: "DE" },
    sameAs: [links.github.url, links.linkedin.url, links.scholar.url],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="grain" aria-hidden="true" />
      <div className="orbs" aria-hidden="true"><div className="orb orb--1" /><div className="orb orb--2" /></div>
      <Particles />
      <NavDock />
      <FloatingFlag />
      <main id="content">
        <div className="page-layout">
          <aside className="profile-sidebar" aria-label="Profile">
            <div className="profile-card">
              <div className="profile-photo-wrap">
                <Image className="profile-photo" src="/profile.jpg" alt={`Portrait of ${site.name}`} width={320} height={320} sizes="(max-width: 768px) 280px, 240px" priority />
              </div>
              <p className="profile-qualification">Dr. rer. medic.</p>
              <h1 className="profile-name">{site.name}</h1>
              <p className="profile-bio">{site.about}</p>
              <p className="profile-affiliation">Research group leader<br /><a href={links.employer.url} {...external("employer")}>STIMULATE · OVGU Magdeburg</a></p>
              <nav className="profile-links" aria-label="Social links">
                {profileLinkKeys.map((key) => <a key={key} className="profile-link" href={links[key].url} {...external(key)}>{links[key].label}</a>)}
              </nav>
            </div>
          </aside>

          <div className="page-content">
            <section className="hero" id="about">
              <p className="hero-kicker">Clinical insight. Practical AI.</p>
              <h2 className="hero-headline">Building software<br />that connects<br /><em>AI and healthcare.</em></h2>
              <p className="hero-intro">I combine medical physics, imaging research, and software development to turn clinical questions into useful tools.</p>
              <p className="hero-work">I lead the {site.researchGroup} research group at <a href={links.employer.url} {...external("employer")}>Research Campus STIMULATE</a>, Otto von Guericke University Magdeburg.</p>
              <div className="hero-meta"><LocalClock timezone={site.timezone} city="Magdeburg" /><span className="meta-chip">Open to projects & collaborations</span></div>
              <div className="hero-cta"><a className="btn btn--primary" href={links.email.url}>Let&apos;s discuss a project</a><a className="btn btn--ghost" href="#projects">Explore my work</a></div>
              <nav className="hero-highlights" aria-label="Selected awards">
                <Link className="hero-highlight" href="/activities/healthcare-hackathon-munich"><span className="highlight-medal" aria-hidden="true">✦</span><span><strong>Winner · Healthcare Hackathon Munich</strong><br />Greatest Impact on the Healthcare System · Team Move2Med</span></Link>
                <Link className="hero-highlight" href="/activities/fomo26"><span className="highlight-medal" aria-hidden="true">✦</span><span><strong>2nd place · MICCAI FOMO26</strong><br />Brain MRI foundation models · Team BrainAI</span></Link>
              </nav>
            </section>

            <Reveal id="projects">
              <div className="section-header"><p className="section-eyebrow">Research meets implementation</p><h2 className="section-title">Selected work</h2><p className="section-subtitle">Clinical AI platforms, medical imaging, and tools for learning.</p></div>
              <div className="project-grid">
                {featured.map((project) => <Link key={project.name} href={`/projects/${project.name}`} className="project-card"><p className="entry-meta">{project.category}</p><h3 className="project-card-title">{project.title}</h3><p className="project-card-desc">{project.description}</p><div className="project-tags">{project.languages.slice(0, 3).map((language) => <span className="tag" key={language}>{language}</span>)}</div><span className="card-action">Project details</span></Link>)}
              </div>
              <details className="quiet-details"><summary>More open-source projects</summary><div className="repo-grid">{other.map((repo) => <a key={repo.name} href={repo.url} className="repo-card" target="_blank" rel="noopener noreferrer"><span className="repo-card-name">{repo.name}</span><span className="repo-card-desc">{repo.description}</span><span className="repo-card-meta">{repo.language}</span></a>)}</div></details>
            </Reveal>

            <Reveal id="activities">
              <div className="section-header"><p className="section-eyebrow">Build, learn, collaborate</p><h2 className="section-title">Hackathons & challenges</h2><p className="section-subtitle">From brain MRI foundation models to hands-on healthcare prototypes.</p></div>
              <div className="activity-grid">{activities.slice(0, 4).map((activity) => <ActivityCard key={activity.slug} activity={activity} />)}</div>
              <Link className="section-link" href="/activities">All hackathons, challenges & events</Link>
            </Reveal>

            <Reveal id="research">
              <div className="section-header"><p className="section-eyebrow">Evidence, exchange, education</p><h2 className="section-title">Research & speaking</h2><p className="section-subtitle">Selected publications and contributions to the medical physics community.</p></div>
              <PublicationList items={publications.slice(0, 3)} />
              <h3 className="subsection-title">Talks, workshops & sessions</h3>
              <ContributionList items={contributions.filter((item) => ["dgmp-precongress-2026", "ecmp-2024", "young-dgn-2024"].includes(item.id))} />
              <Link className="section-link" href="/research">More publications, talks & teaching</Link>
            </Reveal>

            <Reveal id="community">
              <div className="section-header"><p className="section-eyebrow">Connecting people and ideas</p><h2 className="section-title">Community & leadership</h2></div>
              <div className="community-list">{community.map((item) => <a key={item.organisation} href={item.url} className="community-card" target="_blank" rel="noopener noreferrer"><p className="entry-meta">{item.organisation}</p><h3>{item.role}</h3><p>{item.description}</p><span className="text-link">About the organisation</span></a>)}</div>
            </Reveal>

            <Reveal id="contact">
              <div className="contact-panel"><p className="section-eyebrow">Let&apos;s build something useful</p><h2 className="section-title">Have a clinical question<br />or a software idea?</h2><p>I&apos;m interested in software and AI projects, HealthTech development, and research collaborations. Get in touch to discuss your idea, team, or challenge.</p><a className="btn btn--primary" href={links.email.url}>Start a conversation</a></div>
              <nav className="contact-grid" aria-label="Contact and professional profiles">{(Object.keys(links) as LinkKey[]).map((key) => <a key={key} className="contact-card" href={links[key].url} {...external(key)}><span className="contact-card-label">{links[key].label}</span><span className="contact-card-desc">{links[key].description}</span></a>)}</nav>
            </Reveal>

            <Reveal id="skills">
              <h2 className="section-title">A little more about me</h2>
              <details className="quiet-details" id="stack"><summary>Tools, technologies & skills</summary><Stats stats={[{ value: featured.length, label: "Selected projects" }, { value: activities.length, label: "Hackathons & events" }, { value: publications.length, label: "Selected publications" }]} /><TechStack /><div className="skills-grid">{skills.map((group) => <div className="skill-group" key={group.category}><h3 className="skill-category">{group.category}</h3><div className="skill-pills">{group.items.map((item) => <span className="skill-pill" key={item}>{item}</span>)}</div></div>)}</div></details>
              <details className="quiet-details" id="places"><summary>Places I&apos;ve been</summary><PlacesMap /></details>
              <details className="quiet-details"><summary>Earlier versions of this website</summary><p>The ideas and projects from my earlier pages now live together here. You can still visit the original <a href="https://ede1994.github.io/" target="_blank" rel="noopener noreferrer">personal page</a> and <a href="https://ede1994.github.io/portfolio/" target="_blank" rel="noopener noreferrer">developer portfolio</a>.</p></details>
            </Reveal>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
