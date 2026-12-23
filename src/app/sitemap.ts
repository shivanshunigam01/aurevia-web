import type { MetadataRoute } from "next";
import { destinations, properties } from "@/lib/data";
import { absolute } from "@/lib/seo";

const staticPaths = ["/", "/properties", "/experiences", "/celebrations-events", "/corporate-retreats", "/weekend-getaways-delhi-ncr", "/about", "/booking-enquiry", "/reviews", "/contact", "/faqs", "/privacy-policy", "/cancellation-policy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...staticPaths.map((p) => ({ url: absolute(p), lastModified: now, changeFrequency: "weekly" as const, priority: p === "/" ? 1 : 0.7 })),
    ...destinations.map((d) => ({ url: absolute(`/properties/${d.slug}`), lastModified: now, changeFrequency: "weekly" as const, priority: 0.9 })),
    // Demo listings are noindex and excluded until real properties replace them.
    ...properties.filter((p) => !p.isDemo).map((p) => ({ url: absolute(`/stays/${p.slug}`), lastModified: now, priority: 0.8 })),
  ];
}
