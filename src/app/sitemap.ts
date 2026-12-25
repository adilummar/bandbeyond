import type { MetadataRoute } from "next";
import { company } from "@/lib/data";
import { servicePages } from "@/lib/services";
import { landingPages } from "@/lib/landing";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: company.url,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${company.url}/services`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...servicePages.map((service) => ({
      url: `${company.url}/services/${service.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...landingPages.map(({ slug }) => ({
      url: `${company.url}/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
