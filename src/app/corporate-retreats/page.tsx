import type { Metadata } from "next";
import { properties } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { ExperiencePage } from "@/components/layout/ExperiencePage";

export const metadata: Metadata = pageMetadata({
  title: "Corporate Retreat Accommodation",
  description: "Private homes for team offsites, leadership retreats and business stays in Dehradun and Delhi NCR, coordinated by Aurevia.",
  path: "/corporate-retreats",
  image: "/images/15-experience-corporate-retreat.webp",
  keywords: ["corporate retreat accommodation", "team offsite Dehradun", "leadership retreat Delhi NCR", "Aurevia corporate stays"],
});

export default function Page() {
  return (
    <ExperiencePage
      hero={{ eyebrow: "Corporate retreats", title: "Focus,", italic: "away from the office.", intro: "Whole-home accommodation for offsites, strategy sessions and team stays — calmer than a conference hotel, easier than coordinating several rentals.", image: "/images/15-experience-corporate-retreat.webp", imageAlt: "Boardroom table set for a corporate retreat, with hill views", crumbs: [{ name: "Corporate Retreats", path: "/corporate-retreats" }] }}
      blocks={[
        { title: "Space to think", text: "Living rooms and outdoor areas double as informal workspaces. Hill homes in Dehradun suit multi-day retreats; NCR homes suit shorter sessions.", image: "/images/09-dehradun-property-05.webp", alt: "An Aurevia home in Dehradun" },
        { title: "One point of contact", text: "Our team coordinates dates, rooming and arrival details for your group from enquiry to check-out.", image: "/images/11-noida-property-01.webp", alt: "Living room with city views at an Aurevia residence in Noida" },
        { title: "Clear invoicing", text: "Business invoicing and billing details are handled through our reservations process on confirmation.", image: "/images/12-noida-property-02.webp", alt: "An Aurevia residence in Noida" },
      ]}
      list={properties.filter((p) => p.guests >= 8)}
      listTitle="Team-sized"
      cta={{ label: "Request a Corporate Proposal", href: "/booking-enquiry" }}
    />
  );
}
