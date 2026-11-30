import Image from "next/image";
import Footer from "@/components/Footer";
import NavDock from "@/components/NavDock";
import Particles from "@/components/Particles";
import Reveal from "@/components/Reveal";
import Stats from "@/components/Stats";
import TypingText from "@/components/TypingText";
import LocalClock from "@/components/LocalClock";
import FloatingFlag from "@/components/FloatingFlag";
import TechStack from "@/components/TechStack";
import PlacesMap from "@/components/PlacesMap";
import { featured, other } from "@/data/projects";
import { techStack } from "@/data/tech-stack";
import { SITE_URL, heroCta, links, profileLinkKeys, site, skills, type LinkKey } from "@/data/site";

const ext = (key: LinkKey) =>
  key === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" };

function Card({ url, className, children }: { url?: string; className: string; children: React.ReactNode }) {
  return url ? (
    <a href={url} className={className} target="_blank" rel="noopener noreferrer">{children}</a>
  ) : (
    <div className={`${className} ${className}-static`}>{children}</div>
  );
}

export default function Home() {
  const stackCount = techStack.reduce((n, row) => n + row.length, 0);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: SITE_URL,
    image: `${SITE_URL}/profile.jpg`,
    jobTitle: "Research Group Leader, Clinical AI and Medical Imaging",
    worksFor: { "@type": "Organization", name: "Research Campus STIMULATE, Otto von Guericke University Magdeburg" },
    address: { "@type": "PostalAddress", addressLocality: "Magdeburg", addressCountry: "DE" },
    sameAs: [links.github.url, links.linkedin.url, links.scholar.url],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="grain" aria-hidden="true" />
      <div className="orbs" aria-hidden="true">
        <div className="orb orb--1" />
        <div className="orb orb--2" />
        <div className="orb orb--3" />
      </div>
      <Particles />
      <NavDock />
      <FloatingFlag />

      <main id="top">
        <div className="page-layout">
          <aside className="profile-sidebar" aria-label="Profile">
            <div className="profile-card">
              <div className="profile-photo-wrap">
                <Image
                  className="profile-photo"
                  src="/profile.jpg"
                  alt={`Portrait of ${site.name}`}
                  width={320}
                  height={320}
                  priority
                />
              </div>
              <h1 className="profile-name">{site.name}</h1>
              <p className="profile-bio">{site.about}</p>
              <nav className="profile-links" aria-label="Social links">
                {profileLinkKeys.map((k) => (
                  <a key={k} className="profile-link" href={links[k].url} title={links[k].label} {...ext(k)}>
                    {links[k].label}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <div className="page-content">
            <section className="hero" id="about">
              <p className="hero-kicker">Research · Software · Clinical AI</p>
              <p className="hero-tagline">{site.tagline}</p>
              <TypingText roles={site.typingRoles} />
              <div className="hero-meta">
                <LocalClock timezone={site.timezone} city={site.location.split(",")[0]} />
                <span className="meta-chip">{site.location}</span>
              </div>
              <div className="hero-cta">
                {heroCta.map((k, i) => (
                  <a key={k} className={i === 0 ? "btn btn--primary" : "btn btn--ghost"} href={links[k].url} {...ext(k)}>
                    {links[k].label}
                  </a>
                ))}
              </div>
            </section>

            <Stats
              stats={[
                { value: site.stats.featuredProjects, label: "Featured projects" },
                { value: stackCount, label: "Technologies" },
                { value: site.stats.githubRepos, label: "GitHub repos" },
              ]}
            />

            <Reveal id="projects">
              <div className="section-header">
                <h2 className="section-title">Featured Projects</h2>
                <p className="section-subtitle">Selected work at the intersection of medical imaging, AI, and software</p>
              </div>
              <div className="project-grid">
                {featured.map((p) => (
                  <Card key={p.name} url={p.url} className="project-card">
                    <div className="project-card-header">
                      <h3 className="project-card-title">{p.title}</h3>
                      {p.stars > 0 && <span className="project-card-stars">{p.stars}</span>}
                    </div>
                    <p className="project-card-desc">{p.description}</p>
                    <div className="project-tags">
                      {p.languages.map((l) => (
                        <span className="tag" key={l}>{l}</span>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>
            </Reveal>

            <Reveal id="more-projects">
              <div className="section-header">
                <h2 className="section-title">More on GitHub</h2>
                <p className="section-subtitle">Additional repositories and experiments</p>
              </div>
              <div className="repo-grid">
                {other.map((r) => (
                  <Card key={r.name} url={r.url} className="repo-card">
                    <span className="repo-card-name">{r.name}</span>
                    <span className="repo-card-desc">{r.description}</span>
                    <span className="repo-card-meta">
                      <span>{r.language}</span>
                      {r.stars > 0 && <span>{r.stars} ★</span>}
                    </span>
                  </Card>
                ))}
              </div>
            </Reveal>

            <Reveal id="stack">
              <div className="section-header">
                <h2 className="section-title">Tech Stack</h2>
                <p className="section-subtitle">Languages, frameworks, and platforms I build and research with</p>
              </div>
              <TechStack />
            </Reveal>

            <Reveal id="skills">
              <h2 className="section-title">Skills</h2>
              <div className="skills-grid">
                {skills.map((g) => (
                  <div className="skill-group" key={g.category}>
                    <h3 className="skill-category">{g.category}</h3>
                    <div className="skill-pills">
                      {g.items.map((i) => (
                        <span className="skill-pill" key={i}>{i}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal id="places">
              <div className="section-header">
                <h2 className="section-title">Places I&apos;ve been</h2>
              </div>
              <PlacesMap />
            </Reveal>

            <Reveal id="contact">
              <h2 className="section-title">Contact</h2>
              <p className="section-subtitle">Open to collaboration on clinical AI and medical imaging</p>
              <nav className="contact-grid">
                {(Object.keys(links) as LinkKey[]).map((k) => (
                  <a key={k} className="contact-card" href={links[k].url} {...ext(k)}>
                    <span className="contact-card-label">{links[k].label}</span>
                    <span className="contact-card-desc">{links[k].description}</span>
                  </a>
                ))}
              </nav>
            </Reveal>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
