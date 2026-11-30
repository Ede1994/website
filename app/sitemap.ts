import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/imprint", "/privacy"].map((p) => ({
    url: `${SITE_URL}${p}`,
    lastModified: new Date(),
  }));
}
