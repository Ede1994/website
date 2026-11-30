import * as simpleIcons from "simple-icons";
import { techStack } from "@/data/tech-stack";

type SI = { slug: string; path: string; title: string; hex: string };

/** Brand colour, unless it is so dark that it would vanish on the dark theme. */
function fillFor(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum < 0.2 ? "var(--text)" : `#${hex}`;
}
const bySlug = new Map<string, SI>();
for (const v of Object.values(simpleIcons)) {
  if (v && typeof v === "object" && "slug" in v && "path" in v) bySlug.set((v as SI).slug, v as SI);
}

export default function TechStack() {
  return (
    <div className="tech-stack">
      <div className="tech-stack-pyramid" role="list">
        {techStack.map((row, i) => (
          <div className="tech-stack-row" role="listitem" key={i}>
            {row.map((tech) => {
              const icon = tech.icon ? bySlug.get(tech.icon) : undefined;
              return (
                <div className="tech-icon" role="img" aria-label={tech.name} tabIndex={0} key={tech.name}>
                  <span className="tech-icon-label">{tech.name}</span>
                  {icon ? (
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "100%", height: "100%" }}>
                      <path d={icon.path} fill={fillFor(icon.hex)} />
                    </svg>
                  ) : (
                    <span className="tech-icon-fallback">{tech.abbr || tech.name.charAt(0)}</span>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
