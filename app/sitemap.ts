import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { LOCATION_PAGES, SERVICE_PAGES } from "@/lib/landing";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const core = [
    { path: "", priority: 1, freq: "weekly" as const }, // matches the homepage canonical (no trailing slash)
    { path: "/services", priority: 0.9, freq: "monthly" as const },
    { path: "/booking", priority: 0.9, freq: "monthly" as const },
    { path: "/about", priority: 0.8, freq: "monthly" as const },
    { path: "/care-facilities", priority: 0.8, freq: "monthly" as const },
    { path: "/contact", priority: 0.7, freq: "yearly" as const },
    { path: "/testimonials", priority: 0.6, freq: "weekly" as const },
  ];
  const services = SERVICE_PAGES.map((p) => ({ path: `/services/${p.slug}`, priority: 0.8, freq: "monthly" as const }));
  const towns = LOCATION_PAGES.map((p) => ({ path: `/locations/${p.slug}`, priority: 0.7, freq: "monthly" as const }));
  return [...core, ...services, ...towns].map((p) => ({
    url: `${SITE_URL}${p.path}`,
    lastModified: now,
    changeFrequency: p.freq,
    priority: p.priority,
  }));
}
