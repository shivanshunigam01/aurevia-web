import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Destinations, FeaturedProperties, FinalCTA, GuestExperiences, InstagramShowcase, Manifesto, StayYourWay } from "@/components/home/Sections";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMetadata({ title: "Premium B&B and Private Stays in Dehradun & Delhi NCR", description: site.description, path: "/" }),
  title: { absolute: `${site.name} — ${site.tagline}` },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Manifesto />
      <Destinations />
      <FeaturedProperties />
      <StayYourWay />
      <GuestExperiences />
      <InstagramShowcase />
      <FinalCTA />
    </>
  );
}
