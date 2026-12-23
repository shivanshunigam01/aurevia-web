import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { PageHero } from "@/components/layout/PageHero";
import { ImageReveal, Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = pageMetadata({
  title: "About Aurevia",
  description: "Aurevia Stays brings premium B&B hospitality and private homes together across Dehradun, Noida and Faridabad.",
  path: "/about",
  image: "/images/06-dehradun-property-02.webp",
  keywords: ["about Aurevia Stays", "premium hospitality Dehradun", "boutique B&B brand India"],
});

const values = [
  { t: "Home first", d: "Spaces that feel lived-in and personal, never generic." },
  { t: "Thoughtful hosting", d: "Clear communication from enquiry to check-out." },
  { t: "Honest information", d: "We only publish verified details about every stay." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Aurevia" title="Premium stay." italic="Feel at home." intro={site.description} image={"/images/06-dehradun-property-02.webp"} imageAlt="An Aurevia home in Dehradun" crumbs={[{ name: "About", path: "/about" }]} />
      <section className="container-lux grid gap-16 py-28 lg:grid-cols-2 lg:items-center">
        <ImageReveal className="relative aspect-[4/5] rounded-[32px]"><Image src={"/images/11-noida-property-01.webp"} alt="Living room with city views at an Aurevia residence in Noida" fill sizes="50vw" className="object-cover" /></ImageReveal>
        <Reveal>
          <p className="eyebrow">Our story</p>
          <h2 className="display mt-5 text-4xl sm:text-6xl">Hospitality with the <em className="text-bronze">warmth of home.</em></h2>
          <p className="mt-6 text-lg leading-relaxed text-obsidian/70">Aurevia began with a simple idea: a stay should feel like your own home, only more beautiful. Today our portfolio spans six homes in Dehradun, two in Noida and one in Faridabad, with more destinations on the way.</p>
          <p className="mt-4 text-sm text-obsidian/70">Founder story, team and imagery to be supplied by Aurevia.</p>
        </Reveal>
      </section>
      <section className="bg-obsidian py-24 text-ivory">
        <ul className="container-lux grid gap-10 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal as="li" key={v.t} delay={i * 0.1}>
              <span className="font-serif text-5xl text-gold">0{i + 1}</span>
              <h3 className="mt-4 font-serif text-3xl">{v.t}</h3>
              <p className="mt-2 text-ivory/80">{v.d}</p>
            </Reveal>
          ))}
        </ul>
      </section>
    </>
  );
}
