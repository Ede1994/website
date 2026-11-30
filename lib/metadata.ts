import type { Metadata } from "next";
import { SITE_URL, site } from "@/data/site";

export function pageMetadata(title: string, description: string, pathname: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: pathname },
    openGraph: {
      type: "website",
      title: `${title} · ${site.name}`,
      description,
      url: `${SITE_URL}${pathname}`,
      siteName: site.name,
      images: [{ url: "/profile.jpg", width: 320, height: 320, alt: site.name }],
    },
    twitter: { card: "summary", title: `${title} · ${site.name}`, description },
  };
}
