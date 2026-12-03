import type { MetadataRoute } from "next";
import { MIN_PUBLISHED_REVIEWS, SITE_URL } from "@/lib/site";
import { getPublishedTestimonials } from "@/lib/content";
import { BLOG_POSTS } from "@/lib/blog";
import { LOCATIONS_ENABLED, LOCATION_PAGES, SERVICE_PAGES } from "@/lib/landing";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const reviews = await getPublishedTestimonials();
  const now = new Date();
  const core = [
    { path: "", priority: 1, freq: "weekly" as const }, // matches the homepage canonical (no trailing slash)
    { path: "/services", priority: 0.9, freq: "monthly" as const },
    { path: "/booking", priority: 0.9, freq: "monthly" as const },
    { path: "/about", priority: 0.8, freq: "monthly" as const },
    { path: "/care-facilities", priority: 0.8, freq: "monthly" as const },
    { path: "/contact", priority: 0.7, freq: "yearly" as const },
    ...(reviews.length >= MIN_PUBLISHED_REVIEWS ? [{ path: "/testimonials", priority: 0.6, freq: "weekly" as const }] : []),
  ];
  const services = SERVICE_PAGES.map((p) => ({ path: `/${p.slug}`, priority: 0.8, freq: "monthly" as const }));
  const towns = (LOCATIONS_ENABLED ? LOCATION_PAGES : []).map((p) => ({ path: `/locations/${p.slug}`, priority: 0.7, freq: "monthly" as const }));
  const blog = [
    { path: "/blog", priority: 0.6, freq: "weekly" as const },
    ...BLOG_POSTS.map((p) => ({ path: `/blog/${p.slug}`, priority: 0.7, freq: "monthly" as const, modified: p.dateModified })),
  ];
  return [...core, ...services, ...towns, ...blog].map((p) => ({
    url: `${SITE_URL}${p.path}`,
    lastModified: "modified" in p ? new Date(p.modified as string) : now,
    changeFrequency: p.freq,
    priority: p.priority,
  }));
}
