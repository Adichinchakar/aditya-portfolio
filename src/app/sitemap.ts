import { MetadataRoute } from "next";
import { PROJECTS } from "@/data/projects";
import { SITE_URL } from "@/data/site";

const BASE_URL = SITE_URL;

export default function sitemap(): MetadataRoute.Sitemap {
    const now = new Date();

    const staticRoutes: MetadataRoute.Sitemap = [
        { url: BASE_URL, lastModified: now, changeFrequency: "monthly", priority: 1.0 },
        { url: `${BASE_URL}/work`, lastModified: now, changeFrequency: "monthly", priority: 0.95 },
        { url: `${BASE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
        { url: `${BASE_URL}/now`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
        { url: `${BASE_URL}/resume`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    ];

    const caseStudyRoutes: MetadataRoute.Sitemap = PROJECTS.map((p) => ({
        url: `${BASE_URL}${p.href}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.8,
    }));

    return [...staticRoutes, ...caseStudyRoutes];
}
