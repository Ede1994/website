"use client";

import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const items = [
  { id: "projects", label: "Work" },
  { id: "activities", label: "Events" },
  { id: "research", label: "Research" },
  { id: "community", label: "Community" },
  { id: "contact", label: "Contact" },
];

export default function NavDock() {
  const [active, setActive] = useState("about");

  useEffect(() => {
    const sections = items.map((item) => document.getElementById(item.id)).filter((section): section is HTMLElement => Boolean(section));
    let frame = 0;
    const update = () => {
      let current = "about";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= 160) current = section.id;
      }
      setActive(current);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, []);

  return (
    <header className="site-nav" id="site-nav">
      <nav className="nav-dock" aria-label="Page sections">
        {items.map((item) => <a key={item.id} href={`#${item.id}`} className={`nav-dock-link${active === item.id ? " active" : ""}`} aria-current={active === item.id ? "location" : undefined}>{item.label}</a>)}
      </nav>
      <ThemeToggle />
    </header>
  );
}
