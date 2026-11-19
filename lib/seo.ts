import type { Metadata } from "next";

export const SITE_NAME = "Foot Aid";

export const OG_IMAGE = {
  url: "/images/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Foot care nurse gently examining a client's foot during a mobile visit in Calgary",
};

/**
 * Per-page metadata with its own canonical, Open Graph and Twitter tags.
 * A page-level openGraph object replaces the layout's, so every page must set all of it.
 * Titles are absolute (they already end in "| Foot Aid" where needed).
 */
export function buildMetadata(o: { title: string; description: string; path: string; noindex?: boolean }): Metadata {
  return {
    title: { absolute: o.title },
    description: o.description,
    alternates: { canonical: o.path },
    openGraph: {
      title: o.title,
      description: o.description,
      url: o.path,
      siteName: SITE_NAME,
      locale: "en_CA",
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: o.title, description: o.description, images: [OG_IMAGE.url] },
    ...(o.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
