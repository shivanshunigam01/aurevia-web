import type { Metadata } from "next";
import { site } from "./site";
import type { Destination, Property } from "./data";

export const absolute = (path = "/") => `${site.url}${path === "/" ? "" : path}`;

function resolveImage(image?: string, title?: string) {
  if (image) {
    if (image.startsWith("http://") || image.startsWith("https://")) return image;
    return absolute(image.startsWith("/") ? image : `/${image}`);
  }
  const q = title ? `?title=${encodeURIComponent(title)}` : "";
  return absolute(`${site.ogImage}${q}`);
}

export function pageMetadata({
  title,
  description,
  path,
  image,
  keywords,
  noIndex,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string | string[];
  /** Force noindex for this page (demo listings, thank-you pages, etc.). */
  noIndex?: boolean;
}): Metadata {
  const url = absolute(path);
  const ogImage = resolveImage(image, title);
  const fullTitle = `${title} | ${site.name}`;
  const indexable = site.isProduction && !noIndex;

  return {
    title,
    description,
    keywords: keywords ?? [...site.keywords],
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    publisher: site.name,
    category: "travel",
    alternates: { canonical: url },
    robots: indexable
      ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } }
      : { index: false, follow: false },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: site.name,
      type: "website",
      locale: "en_IN",
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}

/* Structured data — verified facts only. No ratings, prices or addresses until supplied. */

export const organizationLd = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  alternateName: site.shortName,
  url: site.url,
  logo: {
    "@type": "ImageObject",
    url: absolute(site.logo),
  },
  image: absolute(site.ogImage),
  slogan: site.tagline,
  description: site.description,
  areaServed: [
    { "@type": "City", name: "Dehradun" },
    { "@type": "City", name: "Noida" },
    { "@type": "City", name: "Faridabad" },
  ],
  ...(site.social.instagramUrl ? { sameAs: [site.social.instagramUrl] } : {}),
  ...(site.contact.email || site.contact.phone
    ? {
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            ...(site.contact.email ? { email: site.contact.email } : {}),
            ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
            areaServed: "IN",
            availableLanguage: ["en", "hi"],
          },
        ],
      }
    : {}),
});

export const websiteLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  url: site.url,
  description: site.description,
  publisher: { "@id": `${site.url}/#organization` },
  inLanguage: "en-IN",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${site.url}/properties?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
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
  description: d.seoDescription,
  image: absolute(d.image),
  brand: { "@type": "Brand", name: site.name },
  areaServed: { "@type": "City", name: d.name },
  address: {
    "@type": "PostalAddress",
    addressLocality: d.name,
    addressRegion: d.region,
    addressCountry: "IN",
  },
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
        description: p.summary,
        image: p.images.map((i) => absolute(i.src)),
        containsPlace: {
          "@type": "Accommodation",
          numberOfBedrooms: p.bedrooms,
          numberOfBathroomsTotal: p.bathrooms,
          occupancy: { "@type": "QuantitativeValue", maxValue: p.guests },
        },
      };

export const faqPageLd = (faqs: { question: string; answer: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
});
