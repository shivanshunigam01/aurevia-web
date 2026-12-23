import type { Metadata } from "next";
import { properties } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { ExperiencePage } from "@/components/layout/ExperiencePage";

export const metadata: Metadata = pageMetadata({
  title: "Weekend Getaways near Delhi NCR",
  description: "Plan a weekend away from Delhi NCR — private stays in Noida and Faridabad close to home, or a longer escape to Aurevia homes in Dehradun.",
  path: "/weekend-getaways-delhi-ncr",
  image: "/images/03-destination-noida.webp",
  keywords: ["weekend getaways Delhi NCR", "Noida private stay", "Faridabad weekend home", "Dehradun weekend trip"],
});

export default function Page() {
  return (
    <ExperiencePage
      hero={{ eyebrow: "Weekend getaways", title: "Two days,", italic: "fully reset.", intro: "Short on time? Choose a private home in NCR. Got a long weekend? Head for the hills in Dehradun.", image: "/images/02-destination-dehradun.webp", imageAlt: "The Dehradun valley and Himalayan foothills", crumbs: [{ name: "Weekend Getaways near Delhi NCR", path: "/weekend-getaways-delhi-ncr" }] }}
      blocks={[
        { title: "Close to home: Noida & Faridabad", text: "Skip the long drive. Our NCR homes give you a private change of scene for a Saturday-to-Sunday stay.", image: "/images/03-destination-noida.webp", alt: "A terrace lounge overlooking the Noida skyline at sunset" },
        { title: "Long weekend: Dehradun", text: "With six homes in the foothills, Dehradun suits long weekends with family or friends.", image: "/images/02-destination-dehradun.webp", alt: "The Dehradun valley and Himalayan foothills" },
      ]}
      list={properties}
      listTitle="Weekend-ready"
      cta={{ label: "Plan a Weekend", href: "/booking-enquiry" }}
    />
  );
}
