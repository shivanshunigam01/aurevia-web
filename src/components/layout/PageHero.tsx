import Image from "next/image";
import { Breadcrumbs } from "./Breadcrumbs";
import { Parallax } from "@/components/motion/Parallax";

export function PageHero({
  eyebrow,
  title,
  italic,
  intro,
  image,
  imageAlt,
  crumbs,
}: {
  eyebrow: string;
  title: string;
  italic?: string;
  intro?: string;
  image: string;
  imageAlt: string;
  crumbs: { name: string; path: string }[];
}) {
  return (
    <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-obsidian text-ivory">
      <Parallax>
        <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="object-cover opacity-70" />
      </Parallax>
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-obsidian/40" />
      <div className="container-lux relative pb-16 pt-40 sm:pb-24">
        <Breadcrumbs items={crumbs} light />
        <p className="eyebrow mt-8 !text-gold">{eyebrow}</p>
        <h1 className="display mt-4 max-w-4xl text-5xl sm:text-7xl lg:text-8xl">
          {title} {italic && <em className="text-gold-soft">{italic}</em>}
        </h1>
        {intro && <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/75 sm:text-lg">{intro}</p>}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, italic, intro, align = "left", light }: { eyebrow: string; title: string; italic?: string; intro?: string; align?: "left" | "center"; light?: boolean }) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className={light ? "eyebrow !text-gold" : "eyebrow"}>{eyebrow}</p>
      <h2 className={`display mt-4 text-4xl sm:text-6xl ${light ? "text-ivory" : ""}`}>
        {title} {italic && <em className={`${light ? "text-gold-soft" : "text-bronze"}`}>{italic}</em>}
      </h2>
      {intro && <p className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? "text-ivory/70" : "text-obsidian/80"}`}>{intro}</p>}
    </div>
  );
}
