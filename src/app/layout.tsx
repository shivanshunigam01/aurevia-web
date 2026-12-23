import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { absolute, organizationLd, websiteLd } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Logo } from "@/components/layout/Logo";
import { MobileBookingBar } from "@/components/layout/MobileBookingBar";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { BackToTop } from "@/components/layout/BackToTop";
import { Suspense } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Analytics } from "@/components/seo/Analytics";

const playfair = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-heading", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

const defaultOg = absolute(`${site.ogImage}?title=${encodeURIComponent(site.tagline)}`);

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [...site.keywords],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "travel",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: site.isProduction
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      }
    : { index: false, follow: false },
  alternates: { canonical: "/" },
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "en_IN",
    type: "website",
    images: [{ url: defaultOg, width: 1200, height: 630, alt: `${site.name} — ${site.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: [defaultOg],
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png" }],
    apple: [{ url: "/apple-icon.png", type: "image/png" }],
    shortcut: "/icon.png",
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: site.shortName,
    statusBarStyle: "black-translucent",
  },
  verification: site.google.searchConsoleVerification
    ? { google: site.google.searchConsoleVerification }
    : undefined,
  other: {
    "geo.region": "IN",
    "geo.placename": "Dehradun, Noida, Faridabad",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F3E9" },
    { media: "(prefers-color-scheme: dark)", color: "#11120F" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        {/* Next.js Metadata API owns title/description/OG; keep only document hints here. */}
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="" />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body className="antialiased">
        <Suspense fallback={null}>
          <SmoothScroll />
        </Suspense>
        <Header logo={<Logo size={68} />} />
        <main id="main">{children}</main>
        <Footer logo={<Logo size={132} />} />
        <MobileBookingBar />
        <BackToTop />
        <JsonLd data={[organizationLd(), websiteLd()]} />
        <Analytics />
      </body>
    </html>
  );
}
