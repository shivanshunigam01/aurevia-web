import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Camera, Heart } from "lucide-react";
import { destinations, experiences, properties } from "@/lib/data";
import { site } from "@/lib/site";
import { reviews } from "@/services";
import { Button } from "@/components/ui/button";
import { InstagramIcon, VerifiedIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/layout/PageHero";
import { ImageReveal, Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { TiltCard } from "@/components/motion/TiltCard";
import { PropertyCard } from "@/components/property/PropertyCard";
import { GoogleRating, ReviewActions, ReviewPlaceholder } from "@/components/property/Reviews";

export function Manifesto() {
  const stats = [
    { n: "9", l: "Private properties" },
    { n: "3", l: "Destinations" },
    { n: site.social.instagramFollowers, l: "Instagram community" },
  ];
  return (
    <section className="container-lux grid gap-16 py-28 lg:grid-cols-[1.1fr_1fr] lg:py-40">
      <Reveal>
        <p className="eyebrow">The Aurevia way</p>
        <h2 className="display mt-6 text-4xl sm:text-6xl">
          Homes made for <em className="text-bronze">lingering</em> — not just for checking in.
        </h2>
      </Reveal>
      <Reveal delay={0.15} className="flex flex-col justify-end">
        <p className="text-lg leading-relaxed text-obsidian/70">
          Aurevia brings the warmth of a private home together with the care of a boutique B&B. Whether it is a weekend with family, a gathering with friends or a team offsite, each stay is shaped around the people in it.
        </p>
        <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-obsidian/10 pt-8">
          {stats.map((s) => (
            <div key={s.l}><dt className="sr-only">{s.l}</dt><dd className="font-serif text-4xl text-bronze sm:text-5xl">{s.n}</dd><p className="mt-2 text-xs uppercase tracking-[0.18em] text-obsidian/70">{s.l}</p></div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}

export function Destinations() {
  return (
    <section id="destinations" className="scroll-mt-20 bg-obsidian py-28 text-ivory lg:py-36">
      <div className="container-lux">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading light eyebrow="Destinations" title="Three places," italic="one feeling." intro="From Himalayan foothills to calm corners of Delhi NCR. More destinations coming soon." />
          <Button asChild variant="ghostLight"><Link href="/properties">View all stays</Link></Button>
        </div>
        <ul className="mt-16 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:grid-rows-2">
          {destinations.map((d, i) => (
            <Reveal as="li" key={d.slug} delay={i * 0.1} className={i === 0 ? "lg:row-span-2" : ""}>
              <TiltCard className="h-full" max={4}>
                <Link href={`/properties/${d.slug}`} className={`group relative block h-full overflow-hidden rounded-[32px] ${i === 0 ? "min-h-[520px] lg:min-h-[760px]" : "min-h-[360px]"}`}>
                  <ImageReveal className="absolute inset-0">
                    <Parallax><Image src={d.image} alt={d.imageAlt} fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover transition duration-[1.8s] ease-[var(--ease-lux)] group-hover:scale-105" /></Parallax>
                  </ImageReveal>
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-8 sm:p-10">
                    <div>
                      <p className="eyebrow !text-gold">{d.region} · {d.propertyCount} {d.propertyCount === 1 ? "property" : "properties"}</p>
                      <h3 className="display mt-3 text-5xl sm:text-6xl">{d.name}</h3>
                      <p className="mt-3 max-w-sm font-serif text-xl italic text-ivory/80">{d.headline}</p>
                    </div>
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-ivory/30 transition duration-500 group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-obsidian" aria-hidden><ArrowUpRight className="h-5 w-5" /></span>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </ul>
        <p className="mt-8 text-center text-sm text-ivory/70">More destinations coming soon.</p>
      </div>
    </section>
  );
}

export function FeaturedProperties() {
  return (
    <section className="container-lux py-28 lg:py-36">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading eyebrow="Featured stays" title="Find the home" italic="that fits the moment." intro="Demonstration listings shown — verified names, photography, capacities and rates will replace them." />
        <Button asChild variant="outline"><Link href="/properties">Browse all nine</Link></Button>
      </div>
      <ul className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {properties.slice(0, 6).map((p, i) => (
          <Reveal as="li" key={p.slug} delay={(i % 3) * 0.1}><PropertyCard p={p} /></Reveal>
        ))}
      </ul>
    </section>
  );
}

export function StayYourWay() {
  return (
    <section className="bg-ivory-2 py-28 lg:py-36">
      <div className="container-lux">
        <SectionHeading align="center" eyebrow="Stay your way" title="Every occasion," italic="beautifully hosted." intro="Celebrations and events are welcomed only at properties whose approved policies allow them — we'll guide you to the right one." />
        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {experiences.map((e, i) => (
            <Reveal as="li" key={e.slug} delay={(i % 3) * 0.08}>
              <Link href={e.slug === "corporate-retreats" ? "/corporate-retreats" : ["birthday-celebrations", "private-gatherings"].includes(e.slug) ? "/celebrations-events" : `/experiences#${e.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-[28px] sm:aspect-[3/4]">
                <Image src={e.image} alt={`${e.title} at an Aurevia stay`} fill sizes="(min-width:1024px) 33vw, 50vw" className="object-cover transition duration-[1.6s] ease-[var(--ease-lux)] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 to-transparent transition duration-700 group-hover:from-bronze/90" />
                <div className="absolute inset-x-0 bottom-0 p-7 text-ivory">
                  <span className="text-xs tracking-[0.14em] text-gold">0{i + 1}</span>
                  <h3 className="mt-2 font-serif text-3xl">{e.title}</h3>
                  <p className="mt-1 text-sm text-ivory/75">{e.line}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export async function GuestExperiences() {
  const summary = await reviews.getSummary();
  return (
    <section className="container-lux py-28 lg:py-36">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading eyebrow="Guest experiences" title="In our guests'" italic="own words." intro="Only verified Google reviews will be shown here. Until the profile is connected, these are clearly marked placeholders." />
        <GoogleRating summary={summary} />
      </div>
      <ul className="mt-14 grid gap-6 md:grid-cols-3">
        {[1, 2, 3].map((n) => <Reveal as="li" key={n} delay={n * 0.08}><ReviewPlaceholder n={n} /></Reveal>)}
      </ul>
      <div className="mt-10"><ReviewActions /></div>
    </section>
  );
}

export function InstagramShowcase() {
  const tiles = [
    { id: "/images/09-dehradun-property-05.webp", alt: "An Aurevia home in Dehradun", t: "Property moments" },
    { id: "/images/10-dehradun-property-06.webp", alt: "An Aurevia home in Dehradun", t: "Slow mornings" },
    { id: "/images/12-noida-property-02.webp", alt: "An Aurevia residence in Noida", t: "Shared tables" },
    { id: "/images/11-noida-property-01.webp", alt: "Living room with city views at an Aurevia residence in Noida", t: "Rest, beautifully" },
    { id: "/images/07-dehradun-property-03.webp", alt: "An Aurevia home in Dehradun", t: "Weekend light" },
  ];
  const url = site.social.instagramUrl;
  return (
    <section className="overflow-hidden bg-obsidian py-28 text-ivory lg:py-36">
      <div className="container-lux grid gap-16 lg:grid-cols-[0.9fr_1.4fr] lg:items-center">
        <Reveal>
          <p className="eyebrow !text-gold">On Instagram</p>
          <h2 className="display mt-5 text-5xl sm:text-6xl">Life at <em className="text-gold-soft">Aurevia.</em></h2>
          <div className="mt-8 flex items-center gap-4">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-tr from-bronze via-gold to-gold-soft text-obsidian"><InstagramIcon className="h-6 w-6" /></span>
            <div>
              <p className="flex items-center gap-1.5 font-semibold">Aurevia Stays {site.social.instagramVerified && <VerifiedIcon />}</p>
              <p className="text-sm text-ivory/80">{site.social.instagramFollowers} followers · Verified account</p>
            </div>
          </div>
          <p className="mt-8 max-w-md leading-relaxed text-ivory/70">Real property moments, guest-ready spaces and the lifestyle around every stay — shared by our team.</p>
          <div className="mt-10">
            {url ? (
              <Button asChild><a href={url} target="_blank" rel="noopener noreferrer"><InstagramIcon />Follow Aurevia Stays</a></Button>
            ) : (
              <Button disabled title="Instagram profile URL to be supplied"><InstagramIcon />Follow Aurevia Stays</Button>
            )}
          </div>
        </Reveal>
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {tiles.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.07} className={i === 0 ? "col-span-2 row-span-2" : ""}>
              <figure className="group relative aspect-square overflow-hidden rounded-2xl">
                <Image src={t.id} alt={t.alt} fill sizes="(min-width:1024px) 25vw, 33vw" className="object-cover transition duration-1000 group-hover:scale-110" />
                <figcaption className="absolute inset-0 flex items-end bg-obsidian/0 p-4 text-sm opacity-0 transition group-hover:bg-obsidian/50 group-hover:opacity-100"><Camera className="mr-2 h-4 w-4" />{t.t}</figcaption>
              </figure>
            </Reveal>
          ))}
          <div className="grid aspect-square place-items-center rounded-2xl border border-dashed border-gold/40 p-3 text-center text-xs text-ivory/70">Live feed connects via Instagram Graph API</div>
        </div>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden py-32 text-ivory lg:py-44">
      <Parallax><Image src={"/images/01-hero-dehradun-twilight.webp"} alt="An Aurevia hillside home in Dehradun lit up at twilight, with mountains behind" fill sizes="100vw" className="object-cover" /></Parallax>
      <div className="absolute inset-0 bg-obsidian/65" />
      <Reveal className="container-lux relative text-center">
        <Heart className="mx-auto h-6 w-6 text-gold" aria-hidden />
        <h2 className="display mx-auto mt-6 max-w-4xl text-5xl sm:text-7xl">Your next beautiful escape <em className="text-gold-soft">begins here.</em></h2>
        <p className="mx-auto mt-6 max-w-xl text-ivory/75">Tell us your dates and the occasion. Our team will find the right Aurevia home and confirm availability personally.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg"><Link href="/booking-enquiry">Start an Enquiry</Link></Button>
          <Button asChild size="lg" variant="ghostLight"><Link href="/properties">Explore Our Stays</Link></Button>
        </div>
      </Reveal>
    </section>
  );
}
