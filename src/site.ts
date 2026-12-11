import type { Metadata } from "next";

/** Site-wide values used by metadata, the sitemap and robots.txt. */
export const site = {
    url: "https://kadan.live",
    name: "Scarlett Kadan",
    description:
        "Scarlett Kadan is a developer from New York State, now a Senior Engineer on the Solution Development team at Belden Inc. in Chicago. See her projects in React, Java, C and more.",
};

/** Link preview image, the file at src/app/opengraph-image.png. */
const previewImage = {
    url: "/opengraph-image.png",
    width: 1200,
    height: 630,
    alt: "Scarlett Kadan | Senior Engineer",
};

/*
 * A page's `openGraph` / `twitter` objects replace the layout's rather than
 * merging with them, so pages spread these shared defaults and override only
 * what differs (title, description, url).
 */
export const baseOpenGraph = {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    images: [previewImage],
} satisfies Metadata["openGraph"];

export const baseTwitter = {
    card: "summary_large_image",
    images: [previewImage],
} satisfies Metadata["twitter"];
