import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { destinations } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { PageHero, SectionHeading } from "@/components/layout/PageHero";
import { PropertyGrid } from "@/components/property/PropertyGrid";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = pageMetadata({
  title: "All Stays",
  description: "Browse every Aurevia private stay and premium B&B across Dehradun, Noida and Faridabad. Filter by destination, guests and occasion.",
  path: "/properties",
  image: "/images/05-dehradun-property-01.webp",
  keywords: [
    "Aurevia properties",
    "private stays Dehradun Noida Faridabad",
    "luxury vacation rentals Uttarakhand",
    "premium B&B Delhi NCR",
  ],
});

export default function PropertiesPage() {
  return (
    <>
      <PageHero eyebrow="The collection" title="Our" italic="stays." intro="Nine private homes across three destinations — each one designed for unhurried time together." image={"/images/05-dehradun-property-01.webp"} imageAlt="Stone and timber Aurevia home with a garden terrace and hill views in Dehradun" crumbs={[{ name: "All Stays", path: "/properties" }]} />
      <section id="destinations" className="container-lux scroll-mt-24 py-20">
        <SectionHeading eyebrow="By destination" title="Choose your" italic="setting." />
        <ul className="mt-10 grid gap-4 sm:grid-cols-3">
          {destinations.map((d, i) => (
            <Reveal as="li" key={d.slug} delay={i * 0.08}>
              <Link href={`/properties/${d.slug}`} className="group relative block aspect-[16/10] overflow-hidden rounded-[24px]">
                <Image src={d.image} alt={d.imageAlt} fill sizes="33vw" className="object-cover transition duration-1000 group-hover:scale-105" />
                <div className="absolute inset-0 bg-obsidian/45 transition group-hover:bg-obsidian/30" />
                <div className="absolute bottom-0 p-6 text-ivory"><h2 className="font-serif text-3xl">{d.name}</h2><p className="text-xs uppercase tracking-[0.14em] text-gold">{d.propertyCount} {d.propertyCount === 1 ? "property" : "properties"}</p></div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>
      <section className="container-lux pb-28">
        <Suspense fallback={<p className="py-20 text-center">Loading stays…</p>}>
          <PropertyGrid />
        </Suspense>
      </section>
    </>
  );
}
