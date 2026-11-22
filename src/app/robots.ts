import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                // /dashboard and /lab are unlinked demos kept for reference only.
                disallow: ["/api/", "/_next/", "/dashboard", "/lab"],
            },
        ],
        sitemap: "https://adityachinchakar.com/sitemap.xml",
    };
}
