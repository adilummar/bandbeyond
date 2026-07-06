import type { MetadataRoute } from "next";
import { company } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: company.url,
      lastModified: new Date("2026-07-06"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
