import assert from "node:assert/strict";
import test from "node:test";
import { existsSync } from "node:fs";
import { activities } from "../data/activities.ts";
import { featured, other } from "../data/projects.ts";
import { publications, contributions } from "../data/research.ts";
import { community } from "../data/community.ts";
import { legal } from "../data/legal.ts";
import { SITE_URL, links } from "../data/site.ts";

const routes = new Set(["/", "/activities", "/research", "/imprint", "/privacy", ...activities.map(item => `/activities/${item.slug}`), ...featured.map(item => `/projects/${item.name}`)]);

test("content identifiers generate unique, safe routes", () => {
  for (const identifiers of [activities.map(item => item.slug), featured.map(item => item.name), publications.map(item => item.id), contributions.map(item => item.id)]) {
    assert.equal(new Set(identifiers).size, identifiers.length, "Duplicate identifier");
    identifiers.forEach(id => assert.match(id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/));
  }
  activities.forEach(item => {
    if (item.projectSlug) assert.ok(routes.has(`/projects/${item.projectSlug}`), `Missing related project: ${item.projectSlug}`);
  });
});

test("content links are HTTPS resources or existing internal destinations", () => {
  const resources = [...activities, ...featured, ...publications, ...contributions].flatMap(item => item.resources);
  const urls = [...resources.map(item => item.url), ...other.map(item => item.url), ...community.map(item => item.url), ...Object.values(links).map(item => item.url)];
  for (const url of urls) {
    if (url.startsWith("/")) assert.ok(routes.has(url.split("#")[0]), `Missing internal route: ${url}`);
    else if (url.startsWith("mailto:")) assert.match(url, /^mailto:[^@\s]+@[^@\s]+\.[^@\s]+$/);
    else assert.equal(new URL(url).protocol, "https:", `Unsafe resource URL: ${url}`);
  }
});

test("published media has real local files and accessible descriptions", () => {
  const localFile = source => {
    assert.ok(source.startsWith("/") && !source.includes(".."), "Use a public/ asset path");
    assert.ok(existsSync(new URL(`../public${source}`, import.meta.url)), `Missing media: ${source}`);
  };
  for (const media of [...activities, ...contributions].flatMap(item => item.media ?? [])) {
    localFile(media.src);
    assert.ok(media.caption.trim());
    if (media.kind === "image") {
      assert.ok(media.alt.trim());
      assert.ok(media.width > 0 && media.height > 0);
    } else {
      localFile(media.captions);
      if (media.poster) localFile(media.poster);
    }
  }
});

test("legal contact data cannot ship with placeholders", () => {
  Object.values(legal).forEach(value => {
    assert.ok(value.trim());
    assert.doesNotMatch(value, /\[|\]|TODO|placeholder/i);
  });
  assert.match(legal.city, /^\d{5} .+/);
  assert.match(legal.email, /^[^@\s]+@[^@\s]+\.[^@\s]+$/);
  assert.equal(new URL(SITE_URL).origin, SITE_URL);
});
