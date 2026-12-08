import { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                // /dashboard is an unlinked demo kept for reference only.
                disallow: ["/api/", "/_next/", "/dashboard"],
            },
        ],
        sitemap: `${SITE_URL}/sitemap.xml`,
    };
}
