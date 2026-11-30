"use client";

import { useEffect } from "react";

/** Adds `is-floating` to the sticky profile card once the page is scrolled. */
export default function FloatingFlag() {
  useEffect(() => {
    const card = document.querySelector(".profile-card");
    if (!card) return;
    const update = () => card.classList.toggle("is-floating", window.scrollY > 80);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return null;
}
