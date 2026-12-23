import type { MetadataRoute } from "next";
import { destinations, properties } from "@/lib/data";
import { absolute } from "@/lib/seo";

const staticRoutes: { path: string; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; priority: number }[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/properties", changeFrequency: "weekly", priority: 0.95 },
  { path: "/experiences", changeFrequency: "monthly", priority: 0.8 },
  { path: "/celebrations-events", changeFrequency: "monthly", priority: 0.8 },
  { path: "/corporate-retreats", changeFrequency: "monthly", priority: 0.8 },
  { path: "/weekend-getaways-delhi-ncr", changeFrequency: "monthly", priority: 0.85 },
  { path: "/about", changeFrequency: "monthly", priority: 0.6 },
  { path: "/booking-enquiry", changeFrequency: "monthly", priority: 0.75 },
  { path: "/reviews", changeFrequency: "weekly", priority: 0.7 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
  { path: "/faqs", changeFrequency: "monthly", priority: 0.65 },
  { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/cancellation-policy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    ...staticRoutes.map((r) => ({
      url: absolute(r.path),
      lastModified: now,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    ...destinations.map((d) => ({
      url: absolute(`/properties/${d.slug}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    // Demo listings stay out of the sitemap until real properties replace them.
    ...properties
      .filter((p) => !p.isDemo)
      .map((p) => ({
        url: absolute(`/stays/${p.slug}`),
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      })),
  ];
}
