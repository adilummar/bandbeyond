import type { MetadataRoute } from "next";
import { company, homeUpdated, privacyUpdated } from "@/lib/data";
import { landingPages } from "@/lib/landing";
import { servicePages, servicesUpdated } from "@/lib/services";
import { workItems } from "@/lib/work";

// lastModified must be the real date the page content changed, never the build date:
// Google only trusts it when it is accurate. It ignores changeFrequency and priority.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: company.url, lastModified: homeUpdated },
    { url: `${company.url}/services`, lastModified: servicesUpdated },
    ...servicePages.map(({ slug }) => ({
      url: `${company.url}/services/${slug}`,
      lastModified: servicesUpdated,
    })),
    ...landingPages.map(({ slug, updated }) => ({
      url: `${company.url}/${slug}`,
      lastModified: updated,
    })),
    ...workItems.map(({ slug, updated }) => ({
      url: `${company.url}/work/${slug}`,
      lastModified: updated,
    })),
    { url: `${company.url}/privacy-policy`, lastModified: privacyUpdated },
  ];
}
