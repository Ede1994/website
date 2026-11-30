"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Content stays readable before hydration and when JavaScript is unavailable. */
export default function Reveal({ id, children }: { id?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || !element.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let animation: Animation | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      animation = element.animate([{ opacity: 0.65, transform: "translateY(10px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 350, easing: "ease-out" });
      observer.disconnect();
    }, { threshold: 0, rootMargin: "0px 0px -30px 0px" });
    observer.observe(element);
    return () => { observer.disconnect(); animation?.cancel(); };
  }, []);
  return <section ref={ref} id={id} className="section">{children}</section>;
}
