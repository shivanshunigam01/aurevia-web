import type { Metadata } from "next";
import { experiences } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { ExperiencePage } from "@/components/layout/ExperiencePage";

export const metadata: Metadata = pageMetadata({
  title: "Experiences",
  description: "Romantic escapes, friends' getaways, family holidays, celebrations, corporate retreats and private gatherings at Aurevia private stays.",
  path: "/experiences",
  image: "/images/14-experience-private-celebrations.webp",
  keywords: ["Aurevia experiences", "family holiday Dehradun", "friends getaway Delhi NCR", "romantic stay Uttarakhand"],
});

const copy: Record<string, string> = {
  "romantic-escapes": "Choose a smaller home, slow mornings and quiet evenings. We can help arrange thoughtful touches on request, subject to the property.",
  "friends-getaways": "Whole-home stays mean shared kitchens, long dinners and space for everyone — without hotel corridors between you.",
  "family-holidays": "Multiple bedrooms, common living areas and room to spread out, so every generation feels at home.",
  "birthday-celebrations": "Mark the day in a private setting. Celebrations are hosted only at properties whose approved policies permit them.",
  "corporate-retreats": "Offsites, strategy days and team stays in calm surroundings, coordinated by a single point of contact.",
  "private-gatherings": "Intimate get-togethers in a home that is yours for the stay — always within the property's approved guest limits.",
};

export default function ExperiencesPage() {
  return (
    <ExperiencePage
      hero={{ eyebrow: "Experiences", title: "Stay", italic: "your way.", intro: "Six ways guests use Aurevia homes — each one shaped around the people and the occasion.", image: "/images/07-dehradun-property-03.webp", imageAlt: "An Aurevia home in Dehradun", crumbs: [{ name: "Experiences", path: "/experiences" }] }}
      policy="Celebrations and events depend on each property's individually approved policies."
      blocks={experiences.map((e) => ({ id: e.slug, title: e.title, text: copy[e.slug], image: e.image, alt: `${e.title} at an Aurevia stay` }))}
      cta={{ label: "Plan Your Stay", href: "/booking-enquiry" }}
    />
  );
}
