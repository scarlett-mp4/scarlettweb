import type { MetadataRoute } from "next";
import { site } from "../site";

// Required for the static export: generate this file at build time.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        { url: site.url, changeFrequency: "monthly", priority: 1 },
        { url: `${site.url}/projects`, changeFrequency: "monthly", priority: 0.8 },
    ];
}
