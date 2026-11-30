import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { setTimeout as delay } from "node:timers/promises";
import { activities } from "../data/activities.ts";
import { featured } from "../data/projects.ts";
import { contributions } from "../data/research.ts";
import { legal } from "../data/legal.ts";
import { SITE_URL, visitedCountries, visitedUSStates } from "../data/site.ts";

const port = process.env.TEST_PORT || "3179";
const origin = `http://127.0.0.1:${port}`;
const child = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", port], { stdio: ["ignore", "pipe", "pipe"] });
let output = "";
child.stdout.on("data", chunk => { output += chunk; });
child.stderr.on("data", chunk => { output += chunk; });
const exited = once(child, "exit");

try {
  let ready = false;
  for (let attempt = 0; attempt < 100; attempt++) {
    if (child.exitCode !== null) throw new Error(output);
    try {
      const response = await fetch(origin);
      if (response.ok && output.includes("Ready")) { ready = true; break; }
    } catch { /* The production server is still starting. */ }
    await delay(200);
  }
  assert.ok(ready, `Production server did not become ready.\n${output}`);
  const paths = ["/", "/activities", "/research", "/imprint", "/privacy", ...activities.map(item => `/activities/${item.slug}`), ...featured.map(item => `/projects/${item.name}`)];
  const pages = await Promise.all(paths.map(async pathname => {
    const response = await fetch(`${origin}${pathname}`);
    assert.equal(response.status, 200, pathname);
    return { pathname, html: await response.text() };
  }));
  const media = [...activities, ...contributions].flatMap(item => item.media ?? []);
  const assets = new Set(media.flatMap(item => [item.src, ...(item.kind === "video" ? [item.captions, ...(item.poster ? [item.poster] : [])] : [])]));
  await Promise.all([...assets].map(async pathname => {
    const response = await fetch(`${origin}${pathname}`);
    assert.equal(response.status, 200, `Media asset: ${pathname}`);
    if (media.some(item => item.kind === "image" && item.src === pathname)) {
      assert.match(response.headers.get("content-type") ?? "", /^image\//, `Image content type: ${pathname}`);
    }
    await response.arrayBuffer();
  }));
  const destinations = new Set([...paths, ...assets]);
  for (const { pathname, html } of pages) {
    assert.match(html, /<html[^>]*lang="en"/, `${pathname}: language`);
    assert.ok(html.includes(`rel="canonical" href="${SITE_URL}${pathname === "/" ? "" : pathname}"`), `${pathname}: canonical`);
    for (const [, href] of html.matchAll(/href="(\/[^"?#]*)[^\"]*"/g)) {
      if (href.startsWith("/_next/") || href === "/favicon.svg") continue;
      assert.ok(destinations.has(href), `${pathname}: broken internal link ${href}`);
    }
  }
  const homepage = pages.find(page => page.pathname === "/").html;
  assert.ok(!homepage.includes('href="https://ede1994.github.io'), "Retired website links must stay removed");
  visitedCountries.forEach(country => assert.ok(homepage.includes(`aria-label="Visited: ${country.name}"`), `Visited country: ${country.name}`));
  visitedUSStates.forEach(state => assert.ok(homepage.includes(`<title>${state.name} · Visited</title>`), `US state SVG title must be one text node: ${state.name}`));
  for (const pathname of ["/imprint", "/privacy"]) {
    const html = pages.find(page => page.pathname === pathname).html;
    assert.ok(html.includes(legal.street) && html.includes(legal.city), `${pathname}: legal contact`);
    assert.match(html, /name="robots" content="noindex/, `${pathname}: noindex`);
  }
  for (const pathname of ["/does-not-exist", "/activities/does-not-exist", "/projects/does-not-exist"]) {
    assert.equal((await fetch(`${origin}${pathname}`)).status, 404, pathname);
  }
  const sitemapResponse = await fetch(`${origin}/sitemap.xml`);
  assert.equal(sitemapResponse.status, 200);
  const sitemap = await sitemapResponse.text();
  for (const pathname of paths.filter(path => !["/imprint", "/privacy"].includes(path))) {
    assert.ok(sitemap.includes(`<loc>${SITE_URL}${pathname === "/" ? "" : pathname}</loc>`), `Sitemap: ${pathname}`);
  }
  assert.ok(!sitemap.includes("/imprint") && !sitemap.includes("/privacy"));
  const robots = await fetch(`${origin}/robots.txt`);
  assert.equal(robots.status, 200);
  assert.ok((await robots.text()).includes(`${SITE_URL}/sitemap.xml`));
  console.log(`Passed: ${pages.length} production pages, ${assets.size} media assets, internal links, canonical URLs, legal contact, sitemap, robots, and 404s.`);
} catch (error) {
  console.error(output);
  throw error;
} finally {
  child.kill("SIGTERM");
  if (child.exitCode === null) await exited;
}
