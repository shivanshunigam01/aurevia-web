import Image from "next/image";
import Link from "next/link";
import { PageHero, SectionHeading } from "./PageHero";
import { ImageReveal, Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { PropertyCard } from "@/components/property/PropertyCard";
import type { Property } from "@/lib/data";

type Block = { id?: string; title: string; text: string; image: string; alt: string };

/** Reusable template for experience-led landing pages. */
export function ExperiencePage({ hero, blocks, policy, list, listTitle, cta }: {
  hero: Parameters<typeof PageHero>[0];
  blocks: Block[];
  policy?: string;
  list?: Property[];
  listTitle?: string;
  cta: { label: string; href: string };
}) {
  return (
    <>
      <PageHero {...hero} />
      {policy && (
        <div className="bg-olive py-5 text-center text-sm text-ivory"><div className="container-lux">{policy}</div></div>
      )}
      <div className="container-lux space-y-28 py-28">
        {blocks.map((b, i) => (
          <section key={b.title} id={b.id} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-20">
            <ImageReveal className={`relative aspect-[4/5] rounded-[32px] sm:aspect-[5/4] ${i % 2 ? "lg:order-2" : ""}`}>
              <Image src={b.image} alt={b.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </ImageReveal>
            <Reveal>
              <span className="font-serif text-6xl text-gold">0{i + 1}</span>
              <h2 className="display mt-4 text-4xl sm:text-5xl">{b.title}</h2>
              <p className="mt-6 text-lg leading-relaxed text-obsidian/70">{b.text}</p>
            </Reveal>
          </section>
        ))}
      </div>
      {list && list.length > 0 && (
        <section className="bg-ivory-2 py-24">
          <div className="container-lux">
            <SectionHeading eyebrow="Suggested stays" title={listTitle ?? "Homes to"} italic="consider." intro="Suitability shown is demonstration data and always subject to the property's approved policy." />
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.slice(0, 3).map((p) => <li key={p.slug}><PropertyCard p={p} /></li>)}</ul>
          </div>
        </section>
      )}
      <section className="container-lux py-24 text-center">
        <h2 className="display text-4xl sm:text-5xl">Let&apos;s plan it <em className="text-bronze">together.</em></h2>
        <Button asChild size="lg" variant="dark" className="mt-8"><Link href={cta.href}>{cta.label}</Link></Button>
      </section>
    </>
  );
}
