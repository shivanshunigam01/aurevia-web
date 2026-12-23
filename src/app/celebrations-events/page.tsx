import type { Metadata } from "next";
import { properties } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { ExperiencePage } from "@/components/layout/ExperiencePage";

export const metadata: Metadata = pageMetadata({
  title: "Celebrations & Events",
  description: "Event-friendly Aurevia properties for birthdays, anniversaries and private gatherings — always subject to each property's approved policy.",
  path: "/celebrations-events",
  image: "/images/14-experience-private-celebrations.webp",
  keywords: ["private celebration venue", "birthday stay Dehradun", "anniversary getaway", "event-friendly private home"],
});

export default function Page() {
  return (
    <ExperiencePage
      hero={{ eyebrow: "Event-friendly properties", title: "Celebrations", italic: "& events.", intro: "Birthdays, anniversaries and intimate gatherings in a private home — hosted with care and within clear guidelines.", image: "/images/14-experience-private-celebrations.webp", imageAlt: "Candlelit celebration dinner on a garden terrace", crumbs: [{ name: "Celebrations & Events", path: "/celebrations-events" }] }}
      policy="Events are only permitted at properties with an approved event policy, and every request is reviewed before confirmation."
      blocks={[
        { title: "Tell us the occasion", text: "Share the date, guest count and the kind of celebration you have in mind. We'll shortlist homes whose policies allow it.", image: "/images/13-faridabad-property-01.webp", alt: "An Aurevia private stay in Faridabad" },
        { title: "Review the property guidelines", text: "Each home has its own rules on guest numbers, timings, music and décor. We share them upfront so there are no surprises.", image: "/images/12-noida-property-02.webp", alt: "An Aurevia residence in Noida" },
        { title: "Confirm and celebrate", text: "Once approved and confirmed through our reservations system, your home is ready for the day.", image: "/images/10-dehradun-property-06.webp", alt: "An Aurevia home in Dehradun" },
      ]}
      list={properties.filter((p) => p.eventPolicy === "on-approval")}
      listTitle="Gathering-friendly"
      cta={{ label: "Enquire About an Event", href: "/booking-enquiry" }}
    />
  );
}
