import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Bath, BedDouble, Check, MapPin, PartyPopper, ShieldCheck, Users } from "lucide-react";
import { eventPolicyLabel, getDestination, getProperty, properties } from "@/lib/data";
import { pageMetadata, propertyLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Gallery } from "@/components/property/Gallery";
import { BookingPanel } from "@/components/property/BookingPanel";
import { PropertyCard } from "@/components/property/PropertyCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/motion/Reveal";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProperty((await params).slug);
  if (!p) return {};
  const d = getDestination(p.destination)!;
  return pageMetadata({
    title: `${p.name}, ${d.name}`,
    description: `${p.bedrooms}-bedroom Aurevia stay in ${d.name} for up to ${p.guests} guests. ${eventPolicyLabel[p.eventPolicy]}. Enquire for availability.`,
    path: `/stays/${p.slug}`,
    image: p.images[0].src,
    keywords: [`${p.name}`, `stay in ${d.name}`, `Aurevia ${d.name}`, `${p.bedrooms} bedroom ${d.name}`],
    // Demo listings must never be indexed.
    noIndex: p.isDemo,
  });
}

export default async function PropertyPage({ params }: Props) {
  const p = getProperty((await params).slug);
  if (!p) notFound();
  const d = getDestination(p.destination)!;
  const related = properties.filter((o) => o.slug !== p.slug && o.destination === p.destination).slice(0, 3);
  const facts = [
    { icon: Users, label: "Guests", value: `Up to ${p.guests}` },
    { icon: BedDouble, label: "Bedrooms", value: p.bedrooms },
    { icon: Bath, label: "Bathrooms", value: p.bathrooms },
    { icon: PartyPopper, label: "Events", value: eventPolicyLabel[p.eventPolicy] },
  ];

  return (
    <div className="bg-ivory pb-24">
      <div className="h-24 bg-obsidian" />
      <div className="container-lux pt-8">
        <Breadcrumbs items={[{ name: "All Stays", path: "/properties" }, { name: d.name, path: `/properties/${d.slug}` }, { name: p.name, path: `/stays/${p.slug}` }]} />
        <div className="mt-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="demo-badge">Demonstration listing — details to be verified</span>
            <h1 className="display mt-4 text-5xl sm:text-7xl">{p.name}</h1>
            <p className="mt-3 flex items-center gap-2 text-obsidian/70"><MapPin className="h-4 w-4 text-bronze" aria-hidden />{p.area}</p>
          </div>
        </div>
        <div className="mt-8"><Gallery images={p.images} /></div>

        <div className="mt-16 grid gap-16 lg:grid-cols-[1fr_400px]">
          <div className="min-w-0">
            <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {facts.map((f) => (
                <div key={f.label} className="rounded-[22px] border border-obsidian/10 bg-white/50 p-5">
                  <f.icon className="h-5 w-5 text-bronze" aria-hidden />
                  <dt className="field-label mt-4">{f.label}</dt>
                  <dd className="text-sm font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>

            <Reveal as="section" className="mt-16">
              <h2 className="eyebrow">Overview</h2>
              <p className="mt-4 font-serif text-3xl leading-snug">{p.summary}</p>
              <div className="prose-lux mt-6">{p.description.map((t, i) => <p key={i}>{t}</p>)}</div>
            </Reveal>

            <Reveal as="section" className="mt-16">
              <h2 className="eyebrow">Amenities</h2>
              <p className="mt-2 text-sm text-obsidian/70">Illustrative list — only verified facilities will be published.</p>
              <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {p.amenities.map((a) => <li key={a} className="flex items-center gap-3 border-b border-obsidian/10 pb-4"><Check className="h-4 w-4 text-olive" aria-hidden />{a}</li>)}
              </ul>
            </Reveal>

            <Reveal as="section" className="mt-16 grid gap-8 rounded-[28px] bg-obsidian p-8 text-ivory sm:grid-cols-2 sm:p-10">
              <div>
                <h2 className="eyebrow !text-gold">Event suitability</h2>
                <p className="mt-4 font-serif text-2xl">{eventPolicyLabel[p.eventPolicy]}</p>
                <p className="mt-3 text-sm leading-relaxed text-ivory/80">Celebrations and gatherings depend on this property&apos;s approved policy, guest count and local regulations. Every event request is reviewed by our team before confirmation.</p>
              </div>
              <div>
                <h2 className="eyebrow !text-gold">House rules</h2>
                <ul className="mt-4 space-y-3 text-sm text-ivory/80">
                  {p.houseRules.map((r) => <li key={r} className="flex gap-3"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />{r}</li>)}
                </ul>
              </div>
            </Reveal>

            <Reveal as="section" className="mt-16">
              <h2 className="eyebrow">Location</h2>
              <div className="relative mt-6 grid aspect-[16/8] place-items-center overflow-hidden rounded-[28px] border border-obsidian/10 bg-[linear-gradient(135deg,#efe8d8_0%,#f7f3e9_100%)]">
                <svg className="absolute inset-0 h-full w-full text-obsidian/[0.06]" aria-hidden><defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="currentColor" /></pattern></defs><rect width="100%" height="100%" fill="url(#grid)" /></svg>
                <div className="relative text-center">
                  <MapPin className="mx-auto h-10 w-10 text-bronze" aria-hidden />
                  <p className="mt-3 font-serif text-2xl">{d.name}, {d.region}</p>
                  <p className="mt-1 text-sm text-obsidian/70">Map placeholder · exact location shared after booking confirmation</p>
                </div>
              </div>
            </Reveal>
          </div>
          <BookingPanel p={p} />
        </div>

        {related.length > 0 && (
          <section className="mt-28">
            <div className="flex items-end justify-between">
              <h2 className="display text-4xl sm:text-5xl">More in <em className="text-bronze">{d.name}</em></h2>
              <Link href={`/properties/${d.slug}`} className="text-sm uppercase tracking-[0.14em] text-bronze hover:underline">View all</Link>
            </div>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((r) => <li key={r.slug}><PropertyCard p={r} /></li>)}</ul>
          </section>
        )}
      </div>
      <JsonLd data={propertyLd(p)} />
    </div>
  );
}
