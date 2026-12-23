import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This Aurevia Stays page could not be found.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="grid min-h-[80vh] place-items-center bg-obsidian px-6 pt-24 text-center text-ivory">
      <div>
        <p className="eyebrow !text-gold">404</p>
        <h1 className="display mt-4 text-6xl">
          This door leads <em className="text-gold-soft">nowhere.</em>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-ivory/70">The page you requested is missing or has moved. Try one of our stays instead.</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button asChild>
            <Link href="/">Return home</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/properties">Browse stays</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
