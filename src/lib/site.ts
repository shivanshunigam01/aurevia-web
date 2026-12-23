/**
 * Single source of truth for verified brand information.
 * Only facts supplied by Aurevia live here. Anything unverified is left empty
 * and the UI shows a clearly labelled placeholder instead.
 */

function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");
  // First Vercel production deploy before a custom domain is set.
  if (process.env.VERCEL_ENV === "production" && process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`.replace(/\/$/, "");
  }
  return "https://aurevia-stays.vercel.app";
}

/** Live production only — preview / staging stay noindex. */
export const isProductionDeploy =
  process.env.NEXT_PUBLIC_SITE_ENV === "production" || process.env.VERCEL_ENV === "production";

export const site = {
  name: "Aurevia Stays",
  shortName: "Aurevia",
  tagline: "Premium Stay. Feel at Home.",
  description:
    "Aurevia Stays offers premium B&B accommodation and private stays in Dehradun, Noida and Faridabad — for quiet escapes, family and friends' getaways, celebrations and corporate gatherings.",
  url: resolveSiteUrl(),
  isProduction: isProductionDeploy,
  logo: "/brand/aurevia-logo.webp",
  /** Default social / OG image (dynamic OG route). */
  ogImage: "/og",
  keywords: [
    "Aurevia Stays",
    "luxury stays Dehradun",
    "premium B&B Noida",
    "private stays Faridabad",
    "weekend getaways Delhi NCR",
    "private villa Dehradun",
    "corporate retreat accommodation",
    "celebration venues Dehradun",
    "boutique stay Uttarakhand",
  ],
  social: {
    instagramFollowers: "3,000+",
    instagramVerified: true,
    /** Supply the real profile URL via NEXT_PUBLIC_INSTAGRAM_URL. */
    instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
  },
  google: {
    reviewsUrl: process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_URL || "",
    writeReviewUrl: process.env.NEXT_PUBLIC_GOOGLE_WRITE_REVIEW_URL || "",
    ga4Id: process.env.NEXT_PUBLIC_GA4_ID || "",
    searchConsoleVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
  },
  contact: {
    // Placeholders until verified contact details are supplied.
    phone: "",
    email: "",
    whatsapp: "",
  },
  pms: "Atlas PMS",
} as const;

export const nav = [
  { label: "Stays", href: "/properties" },
  { label: "Destinations", href: "/properties#destinations" },
  { label: "Experiences", href: "/experiences" },
  { label: "Celebrations", href: "/celebrations-events" },
  { label: "Corporate", href: "/corporate-retreats" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
