import type { MetadataRoute } from "next";
import { idpMeta } from "@/data/idp";
import { legalDocs, siteUrl, updatedIso } from "@/data/legal";

export const dynamic = "force-static";

// trailingSlash is only enabled for the static export (see next.config.ts)
const slash = process.env.STATIC_EXPORT === "1" ? "/" : "";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}${idpMeta.path}${slash}`, lastModified: idpMeta.updatedIso, changeFrequency: "monthly", priority: 0.8 },
    ...legalDocs.map((d) => ({
      url: `${siteUrl}/${d.slug}${slash}`,
      lastModified: updatedIso,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
