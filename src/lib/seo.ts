import type { Metadata } from "next";
import { site } from "./site";
import type { Destination, Property } from "./data";

export const absolute = (path = "/") => `${site.url}${path === "/" ? "" : path}`;

export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const url = absolute(path);
  const ogImage = image ?? absolute(`/og?title=${encodeURIComponent(title)}`);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url,
      siteName: site.name,
      type: "website",
      locale: "en_IN",
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, images: [ogImage] },
  };
}

/* Structured data — verified facts only. No ratings, prices or addresses until supplied. */

export const organizationLd = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: absolute(site.logo),
  slogan: site.tagline,
  ...(site.social.instagramUrl ? { sameAs: [site.social.instagramUrl] } : {}),
});

export const websiteLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
});

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: absolute(it.path),
  })),
});

export const destinationLd = (d: Destination) => ({
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: `${site.name} — ${d.name}`,
  url: absolute(`/properties/${d.slug}`),
  brand: { "@type": "Brand", name: site.name },
  areaServed: { "@type": "City", name: d.name },
  address: { "@type": "PostalAddress", addressLocality: d.name, addressRegion: d.region, addressCountry: "IN" },
});

/** Only emitted for verified (non-demo) properties. */
export const propertyLd = (p: Property) =>
  p.isDemo
    ? null
    : {
        "@context": "https://schema.org",
        "@type": "VacationRental",
        name: p.name,
        url: absolute(`/stays/${p.slug}`),
        image: p.images.map((i) => i.src),
        containsPlace: { "@type": "Accommodation", occupancy: { "@type": "QuantitativeValue", maxValue: p.guests } },
      };
