const I = (n: string) => `/images/${n}.webp`;

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type DestinationSlug = "dehradun" | "noida" | "faridabad";

export interface Destination {
  slug: DestinationSlug;
  name: string;
  region: string;
  /** Verified portfolio count supplied by Aurevia. */
  propertyCount: number;
  headline: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  focus: string;
  image: string;
  imageAlt: string;
}

export type StayType = "stay" | "gathering" | "both";

export interface Property {
  slug: string;
  /** True for every entry until Aurevia supplies real property data. */
  isDemo: true;
  name: string;
  destination: DestinationSlug;
  area: string;
  summary: string;
  description: string[];
  guests: number;
  bedrooms: number;
  bathrooms: number;
  stayType: StayType;
  amenities: string[];
  /** Event suitability is always subject to the property's approved policy. */
  eventPolicy: "on-approval" | "not-permitted" | "pending";
  houseRules: string[];
  images: { src: string; alt: string }[];
  indicativeRate?: string;
}

/* ------------------------------------------------------------------ */
/* Destinations (counts verified)                                      */
/* ------------------------------------------------------------------ */

export const destinations: Destination[] = [
  {
    slug: "dehradun",
    name: "Dehradun",
    region: "Uttarakhand",
    propertyCount: 6,
    headline: "Valley mornings, slow evenings.",
    intro:
      "Our largest collection sits at the foothills of the Himalaya — private homes for unhurried family holidays, long weekends with friends and quiet escapes framed by hills and forest air.",
    seoTitle: "Luxury Stays in Dehradun",
    seoDescription:
      "Explore six premium private stays and B&B homes by Aurevia in Dehradun — for family holidays, friends' getaways and quiet hill escapes.",
    focus: "Luxury stays in Dehradun",
    image: I("02-destination-dehradun"),
    imageAlt: "The Dehradun valley and Himalayan foothills",
  },
  {
    slug: "noida",
    name: "Noida",
    region: "Delhi NCR",
    propertyCount: 2,
    headline: "A calm address within the city.",
    intro:
      "Two refined homes in Noida for business travellers, visiting families and intimate city celebrations — the comfort of a private residence with the polish of a boutique B&B.",
    seoTitle: "Premium B&B in Noida",
    seoDescription:
      "Discover two premium B&B residences by Aurevia in Noida, Delhi NCR — suited to business stays, visiting families and small private gatherings.",
    focus: "Premium B&B in Noida",
    image: I("03-destination-noida"),
    imageAlt: "A terrace lounge overlooking the Noida skyline at sunset",
  },
  {
    slug: "faridabad",
    name: "Faridabad",
    region: "Delhi NCR",
    propertyCount: 1,
    headline: "Private space, close to everything.",
    intro:
      "A single private stay in Faridabad for weekends away from the city's pace without the long drive — designed for families, friends and small gatherings that want the whole home to themselves.",
    seoTitle: "Private Stays in Faridabad",
    seoDescription:
      "A private stay by Aurevia in Faridabad, Delhi NCR — a whole-home weekend getaway for families and friends close to the city.",
    focus: "Private stays in Faridabad",
    image: I("04-destination-faridabad"),
    imageAlt: "A private home in Faridabad",
  },
];

export const getDestination = (slug: string) => destinations.find((d) => d.slug === slug);

/* ------------------------------------------------------------------ */
/* Demonstration properties                                            */
/* Replace with real names, photos, capacities and prices from Atlas PMS. */
/* Do not add reviews, ratings or availability here.                   */
/* ------------------------------------------------------------------ */

/** Aurevia-supplied imagery. Each listing leads with its own photo, then others from the same region. */
const photo = {
  dehradun: ["05-dehradun-property-01", "06-dehradun-property-02", "07-dehradun-property-03", "08-dehradun-property-04", "09-dehradun-property-05", "10-dehradun-property-06", "02-destination-dehradun", "01-hero-dehradun-twilight"],
  noida: ["11-noida-property-01", "12-noida-property-02", "03-destination-noida"],
  faridabad: ["13-faridabad-property-01", "04-destination-faridabad"],
} as const;

function gallery(destination: DestinationSlug, cover: number) {
  const list = photo[destination];
  const ordered = [list[cover], ...list.filter((_, i) => i !== cover)];
  const extras = ["14-experience-private-celebrations"];
  return [...ordered, ...extras].slice(0, Math.max(5, ordered.length)).map((n) => I(n));
}

const baseRules = [
  "Check-in and check-out times as confirmed at booking",
  "Valid government ID required for all guests",
  "Quiet hours as per the property's approved policy",
  "Events and gatherings only with prior written approval",
];

function demo(
  n: number,
  destination: DestinationSlug,
  cover: number,
  guests: number,
  bedrooms: number,
  bathrooms: number,
  stayType: StayType,
  eventPolicy: Property["eventPolicy"],
): Property {
  const d = getDestination(destination)!;
  const label = `Demo Property ${String(n).padStart(2, "0")}`;
  return {
    slug: `demo-property-${String(n).padStart(2, "0")}-${destination}`,
    isDemo: true,
    name: label,
    destination,
    area: `${d.name}, ${d.region}`,
    summary: `Placeholder listing for a ${bedrooms}-bedroom Aurevia home in ${d.name}. Replace with verified property details.`,
    description: [
      `This is demonstration content showing how a ${d.name} property page will present its story, spaces and character once Aurevia supplies the verified description.`,
      "Use this section for the property's setting, the feeling of the home, how guests typically use it and what makes it distinctive. Facilities listed below are illustrative layout examples only.",
    ],
    guests,
    bedrooms,
    bathrooms,
    stayType,
    amenities: ["Wi-Fi (to be confirmed)", "Parking (to be confirmed)", "Kitchen access (to be confirmed)", "Housekeeping (to be confirmed)", "Power backup (to be confirmed)", "Outdoor seating (to be confirmed)"],
    eventPolicy,
    houseRules: baseRules,
    images: gallery(destination, cover).map((src, k) => ({ src, alt: `${label}, ${d.name} — photo ${k + 1} of the property and its surroundings` })),
  };
}

export const properties: Property[] = [
  demo(1, "dehradun", 0, 8, 4, 4, "both", "on-approval"),
  demo(2, "dehradun", 1, 6, 3, 3, "stay", "not-permitted"),
  demo(3, "dehradun", 2, 10, 5, 5, "both", "on-approval"),
  demo(4, "dehradun", 3, 4, 2, 2, "stay", "pending"),
  demo(5, "dehradun", 4, 12, 6, 6, "gathering", "on-approval"),
  demo(6, "dehradun", 5, 6, 3, 3, "stay", "pending"),
  demo(7, "noida", 0, 6, 3, 3, "both", "on-approval"),
  demo(8, "noida", 1, 4, 2, 2, "stay", "not-permitted"),
  demo(9, "faridabad", 0, 10, 4, 4, "both", "on-approval"),
];

export const getProperty = (slug: string) => properties.find((p) => p.slug === slug);
export const propertiesIn = (d: DestinationSlug) => properties.filter((p) => p.destination === d);

export const eventPolicyLabel: Record<Property["eventPolicy"], string> = {
  "on-approval": "Gatherings considered on approval",
  "not-permitted": "Stays only — no events",
  pending: "Event policy to be confirmed",
};

/* ------------------------------------------------------------------ */
/* Experiences                                                         */
/* ------------------------------------------------------------------ */

export const experiences = [
  { slug: "romantic-escapes", title: "Romantic Escapes", line: "Unhurried time for two.", image: I("08-dehradun-property-04") },
  { slug: "friends-getaways", title: "Friends' Getaways", line: "One home, everyone together.", image: I("07-dehradun-property-03") },
  { slug: "family-holidays", title: "Family Holidays", line: "Room for every generation.", image: I("09-dehradun-property-05") },
  { slug: "birthday-celebrations", title: "Birthday Celebrations", line: "Mark the day beautifully.", image: I("14-experience-private-celebrations") },
  { slug: "corporate-retreats", title: "Corporate Retreats", line: "Focus, away from the office.", image: I("15-experience-corporate-retreat") },
  { slug: "private-gatherings", title: "Private Gatherings", line: "Intimate occasions, your way.", image: I("13-faridabad-property-01") },
] as const;

export const stayPreferences = [
  "Quiet stay",
  "Family holiday",
  "Friends' getaway",
  "Celebration",
  "Corporate retreat",
  "Private gathering",
] as const;
