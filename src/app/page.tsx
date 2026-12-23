import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Destinations, FeaturedProperties, FinalCTA, GuestExperiences, InstagramShowcase, Manifesto, StayYourWay } from "@/components/home/Sections";
import { absolute, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { destinations } from "@/lib/data";
import { JsonLd } from "@/components/seo/JsonLd";

const homeTitle = "Premium B&B and Private Stays in Dehradun & Delhi NCR";

export const metadata: Metadata = {
  ...pageMetadata({
    title: homeTitle,
    description: site.description,
    path: "/",
    keywords: [
      ...site.keywords,
      "Aurevia Stays Dehradun",
      "private home stay Delhi NCR",
      "luxury B&B India",
    ],
  }),
  title: { absolute: `${site.name} — ${site.tagline}` },
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: absolute(`${site.ogImage}?title=${encodeURIComponent(site.tagline)}`),
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.tagline}`,
      },
    ],
  },
};

const homeLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${site.url}/#webpage`,
  url: site.url,
  name: `${site.name} — ${site.tagline}`,
  description: site.description,
  isPartOf: { "@id": `${site.url}/#website` },
  about: { "@id": `${site.url}/#organization` },
  inLanguage: "en-IN",
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: absolute("/images/01-hero-dehradun-twilight.webp"),
  },
};

const destinationsLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Aurevia destinations",
  itemListElement: destinations.map((d, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: d.seoTitle,
    url: absolute(`/properties/${d.slug}`),
  })),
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
      <JsonLd data={[homeLd, destinationsLd]} />
    </>
  );
}
