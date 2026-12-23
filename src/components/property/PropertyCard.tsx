import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BedDouble, Users } from "lucide-react";
import { getDestination, type Property } from "@/lib/data";
import { TiltCard } from "@/components/motion/TiltCard";

export function PropertyCard({ p, priority }: { p: Property; priority?: boolean }) {
  return (
    <TiltCard className="h-full">
      <article className="group relative flex h-full flex-col">
        <Link href={`/stays/${p.slug}`} className="relative block aspect-[4/5] overflow-hidden rounded-[28px] bg-obsidian">
          <Image src={p.images[0].src} alt={p.images[0].alt} fill priority={priority} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-[1.6s] ease-[var(--ease-lux)] group-hover:scale-105" />
          <Image src={p.images[1].src} alt="" fill sizes="33vw" className="object-cover opacity-0 transition duration-1000 group-hover:opacity-100" aria-hidden />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent" />
          <span className="demo-badge absolute left-4 top-4">Demo listing</span>
          <span className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-ivory/90 text-obsidian transition duration-500 group-hover:rotate-45 group-hover:bg-gold" aria-hidden>
            <ArrowUpRight className="h-4 w-4" />
          </span>
          <div className="absolute inset-x-0 bottom-0 p-6 text-ivory [transform:translateZ(40px)]">
            <p className="eyebrow !text-gold">{getDestination(p.destination)?.name}</p>
            <h3 className="mt-2 font-serif text-3xl">{p.name}</h3>
            <div className="mt-3 flex gap-5 text-xs text-ivory/75">
              <span className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5" aria-hidden />Up to {p.guests}</span>
              <span className="flex items-center gap-1.5"><BedDouble className="h-3.5 w-3.5" aria-hidden />{p.bedrooms} bedrooms</span>
            </div>
          </div>
        </Link>
      </article>
    </TiltCard>
  );
}
