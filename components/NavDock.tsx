"use client";

import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const items = [
  { id: "about", label: "About", paths: ["M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z"] },
  { id: "projects", label: "Projects", paths: ["M4 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z"] },
  { id: "skills", label: "Skills", paths: ["M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", "M4 12h16"], rect: true },
  {
    id: "stack",
    label: "Tech stack",
    paths: ["M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z"],
  },
  { id: "contact", label: "Contact", paths: ["M12 20h9", "M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z"] },
];

export default function NavDock() {
  const [active, setActive] = useState("about");

  useEffect(() => {
    const sections = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { threshold: 0.3, rootMargin: "-20% 0px -60% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-nav" id="site-nav">
      <nav className="nav-dock" aria-label="Page sections">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`nav-dock-link${active === item.id ? " active" : ""}`}
            aria-label={item.label}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {item.rect && <rect x="4" y="7" width="16" height="13" rx="2" />}
              {item.paths.map((d) => (
                <path key={d} d={d} />
              ))}
            </svg>
          </a>
        ))}
      </nav>
      <ThemeToggle />
    </header>
  );
}
