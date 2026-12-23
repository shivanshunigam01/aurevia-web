import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { organizationLd, websiteLd } from "@/lib/seo";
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

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  robots: site.isProduction ? { index: true, follow: true } : { index: false, follow: false },
  alternates: { canonical: site.url },
  openGraph: { siteName: site.name, locale: "en_IN", type: "website", images: [{ url: "/og", width: 1200, height: 630 }] },
  verification: site.google.searchConsoleVerification ? { google: site.google.searchConsoleVerification } : undefined,
};

export const viewport: Viewport = { themeColor: "#11120F", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${playfair.variable} ${inter.variable}`}>
      <body className="antialiased">
        <Suspense fallback={null}><SmoothScroll /></Suspense>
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
