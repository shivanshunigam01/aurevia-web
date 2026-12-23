import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { destinations, getDestination, propertiesIn } from "@/lib/data";
import { destinationLd, pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { PropertyGrid } from "@/components/property/PropertyGrid";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/button";

type Props = { params: Promise<{ destination: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return destinations.map((d) => ({ destination: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = getDestination((await params).destination);
  if (!d) return {};
  return pageMetadata({
    title: d.seoTitle,
    description: d.seoDescription,
    path: `/properties/${d.slug}`,
    image: d.image,
    keywords: [d.seoTitle, d.focus, `Aurevia ${d.name}`, `${d.name} ${d.region}`, "private stay", "premium B&B"],
  });
}

export default async function DestinationPage({ params }: Props) {
  const d = getDestination((await params).destination);
  if (!d) notFound();
  const list = propertiesIn(d.slug);
  const others = destinations.filter((o) => o.slug !== d.slug);
  return (
    <>
      <PageHero eyebrow={`${d.region} · ${d.propertyCount} ${d.propertyCount === 1 ? "property" : "properties"}`} title={d.seoTitle.replace(d.name, "").trim() || "Stays in"} italic={d.name} intro={d.intro} image={d.image} imageAlt={d.imageAlt} crumbs={[{ name: "All Stays", path: "/properties" }, { name: d.name, path: `/properties/${d.slug}` }]} />
      <section className="container-lux py-20">
        <div className="mb-12 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <p className="max-w-2xl font-serif text-3xl leading-snug">{d.headline} <span className="text-obsidian/70">{list.length} demonstration listings shown for {d.name}.</span></p>
          <Button asChild variant="dark"><Link href={`/booking-enquiry?destination=${d.slug}`}>Enquire for {d.name}</Link></Button>
        </div>
        <Suspense><PropertyGrid lockDestination={d.slug} /></Suspense>
      </section>
      <section className="border-t border-obsidian/10 bg-ivory-2 py-16">
        <div className="container-lux flex flex-wrap items-center gap-4">
          <span className="eyebrow">Also explore</span>
          {others.map((o) => <Link key={o.slug} href={`/properties/${o.slug}`} className="rounded-full border border-obsidian/15 px-5 py-2 hover:border-gold">{o.seoTitle}</Link>)}
          <Link href="/weekend-getaways-delhi-ncr" className="rounded-full border border-obsidian/15 px-5 py-2 hover:border-gold">Weekend getaways near Delhi NCR</Link>
        </div>
      </section>
      <JsonLd data={destinationLd(d)} />
    </>
  );
}
