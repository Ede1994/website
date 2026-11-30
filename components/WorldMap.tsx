"use client";

import { useState } from "react";

export type MapCountry = { d: string; id: string; name?: string };

export default function WorldMap({ countries, count }: { countries: MapCountry[]; count: number }) {
  const [tip, setTip] = useState("");

  return (
    <>
      <div className="map-header">
        <div>
          <p className="map-subtitle">
            Explore a highlighted country · <span className="country-count">{count}</span> countries so far
          </p>
        </div>
        <p className={`map-tooltip${tip ? " visible" : ""}`} aria-live="polite">{tip}</p>
      </div>
      <div className="map-wrap">
        <svg id="world-map" viewBox="0 0 960 520" role="group" aria-label="Map of visited countries">
          <title>Interactive map of countries visited</title>
          {countries.map((c) =>
            c.name ? (
              <path
                key={c.id}
                d={c.d}
                className="country visited"
                tabIndex={0}
                role="button"
                aria-label={`Visited: ${c.name}`}
                onMouseEnter={() => setTip(c.name!)}
                onFocus={() => setTip(c.name!)}
                onMouseLeave={() => setTip("")}
                onBlur={() => setTip("")}
                onClick={() => setTip(`${c.name} ✓`)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setTip(`${c.name} ✓`);
                  }
                }}
              />
            ) : (
              <path key={c.id} d={c.d} className="country" />
            ),
          )}
        </svg>
        <div className="map-legend">
          <span className="legend-item"><span className="legend-swatch legend-swatch--visited" /> Visited</span>
          <span className="legend-item"><span className="legend-swatch legend-swatch--other" /> Not yet</span>
        </div>
      </div>
      <details className="country-list"><summary>Visited countries as a list</summary><ul>{countries.filter((country) => country.name).map((country) => <li key={country.id}>{country.name}</li>)}</ul></details>
    </>
  );
}
