"use client";

import { useState } from "react";

export type MapCountry = { d: string; id: string; countryId: string; name?: string };
export type MapState = { d: string; id: string; name: string; visited: boolean };

export default function WorldMap({ countries, states, visitedStates, count }: {
  countries: MapCountry[];
  states: MapState[];
  visitedStates: { id: string; name: string; city?: string }[];
  count: number;
}) {
  const [tip, setTip] = useState("");
  const [showStates, setShowStates] = useState(false);

  function selectCountry(country: MapCountry) {
    setTip(`${country.name} ✓`);
    if (country.countryId === "840") setShowStates((shown) => !shown);
  }

  return (
    <>
      <div className="map-header">
        <div>
          <p className="map-subtitle">
            Explore a highlighted country · <span className="country-count">{count}</span> countries so far
          </p>
          <p className="map-hint">Select the United States to explore the states I&apos;ve visited.</p>
        </div>
        <p className={`map-tooltip${tip ? " visible" : ""}`} aria-live="polite">{tip || "\u00a0"}</p>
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
                aria-expanded={c.countryId === "840" ? showStates : undefined}
                aria-controls={c.countryId === "840" ? "visited-us-states" : undefined}
                onMouseEnter={() => setTip(c.name!)}
                onFocus={() => setTip(c.name!)}
                onMouseLeave={() => setTip("")}
                onBlur={() => setTip("")}
                onClick={() => selectCountry(c)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    selectCountry(c);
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
      <section className="us-states-panel" id="visited-us-states" aria-labelledby="us-states-title" hidden={!showStates}>
        <div className="us-states-heading"><h3 id="us-states-title">United States · {visitedStates.length} states visited</h3><button type="button" className="map-state-toggle" onClick={() => setShowStates(false)}>Hide states</button></div>
        <svg className="us-states-map" viewBox="0 0 975 610" role="img" aria-label={`Visited US states: ${visitedStates.map((state) => state.name).join(", ")}`}>
          <title>Visited states in the United States</title>
          {states.map((state) => <path key={state.id} d={state.d} className={`country us-state${state.visited ? " visited" : ""}`}><title>{`${state.name}${state.visited ? " · Visited" : ""}`}</title></path>)}
        </svg>
        <ul className="visited-states-list">{visitedStates.map((state) => <li key={state.id}><strong>{state.name}</strong>{state.city && <span>{state.city}</span>}</li>)}</ul>
      </section>
      <details className="country-list"><summary>Visited countries as a list</summary><ul>{countries.filter((country) => country.name).map((country) => <li key={country.id}>{country.countryId === "840" ? <button type="button" className="map-state-toggle" aria-expanded={showStates} aria-controls="visited-us-states" onClick={() => setShowStates((shown) => !shown)}>United States · states</button> : country.name}</li>)}</ul></details>
    </>
  );
}
