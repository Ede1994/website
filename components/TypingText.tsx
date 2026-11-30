"use client";

import { useEffect, useState } from "react";

export default function TypingText({ roles }: { roles: readonly string[] }) {
  const [text, setText] = useState(roles[0] ?? "");

  useEffect(() => {
    if (!roles.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    function tick() {
      const current = roles[roleIndex];
      setText(deleting ? current.slice(0, charIndex--) : current.slice(0, charIndex++));
      let delay = deleting ? 35 : 55;
      if (!deleting && charIndex === current.length + 1) {
        deleting = true;
        delay = 1800;
        charIndex = current.length;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 400;
      }
      timer = setTimeout(tick, delay);
    }
    tick();
    return () => clearTimeout(timer);
  }, [roles]);

  return (
    <p className="hero-typing">
      <span className="sr-only">{roles[0]}</span>
      <span aria-hidden="true">{text}</span>
      <span className="typing-cursor" aria-hidden="true">|</span>
    </p>
  );
}
