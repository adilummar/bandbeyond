import type { MetadataRoute } from "next";
import { company } from "@/lib/data";
import { landingPages } from "@/lib/landing";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: company.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...landingPages.map(({ slug }) => ({
      url: `${company.url}/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
