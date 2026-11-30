import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";
import { activities } from "@/data/activities";
import { featured } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/activities", "/research", ...activities.map((item) => `/activities/${item.slug}`), ...featured.map((item) => `/projects/${item.name}`)].map((p) => ({
    url: `${SITE_URL}${p}`,
  }));
}
