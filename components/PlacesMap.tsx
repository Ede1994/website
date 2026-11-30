import { readFileSync } from "node:fs";
import path from "node:path";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology } from "topojson-specification";
import WorldMap, { type MapCountry } from "./WorldMap";
import { visitedCountries } from "@/data/site";

/** Server component: projects the world map to SVG paths at build time. */
export default function PlacesMap() {
  const file = path.join(process.cwd(), "node_modules/world-atlas/countries-110m.json");
  const topo = JSON.parse(readFileSync(file, "utf8")) as Topology;
  const features = (feature(topo, topo.objects.countries) as unknown as {
    features: { id?: string | number; geometry: never; type: "Feature"; properties: object }[];
  }).features;

  const projection = geoNaturalEarth1().scale(155).translate([480, 260]);
  const toPath = geoPath(projection);
  const visited = new Map(visitedCountries.map((c) => [c.id, c.name]));

  const countries: MapCountry[] = [];
  features.forEach((f, i) => {
    const id = String(f.id ?? "").padStart(3, "0");
    const d = toPath(f as never);
    if (d) countries.push({ d, id: `${id}-${i}`, name: visited.get(id) });
  });

  return <WorldMap countries={countries} count={visitedCountries.length} />;
}
