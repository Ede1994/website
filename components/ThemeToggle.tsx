"use client";

import { useSyncExternalStore } from "react";

function subscribe(notify: () => void) {
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const snapshot = () => document.documentElement.dataset.theme === "dark" ? "dark" : "light";
const serverSnapshot = () => "light";

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch { /* Theme switching also works without storage. */ }
  }
  return <button type="button" className="theme-toggle" onClick={toggle} aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}><span className="theme-icon theme-icon--sun" aria-hidden="true">☀</span><span className="theme-icon theme-icon--moon" aria-hidden="true">☾</span></button>;
}
