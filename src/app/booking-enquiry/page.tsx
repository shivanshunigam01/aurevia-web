import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { EnquiryForm } from "@/components/booking/EnquiryForm";

export const metadata: Metadata = pageMetadata({
  title: "Booking Enquiry",
  description: "Send a booking enquiry to Aurevia Stays. Our team checks availability and replies to confirm your stay.",
  path: "/booking-enquiry",
  keywords: ["book Aurevia stay", "Aurevia booking enquiry", "reserve private stay Dehradun"],
});

type Props = { searchParams: Promise<{ property?: string; destination?: string }> };

export default async function BookingEnquiryPage({ searchParams }: Props) {
  const { property, destination } = await searchParams;
  return (
    <>
      <div className="h-24 bg-obsidian" />
      <div className="container-lux grid gap-16 py-16 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Breadcrumbs items={[{ name: "Booking Enquiry", path: "/booking-enquiry" }]} />
          <h1 className="display mt-8 text-5xl sm:text-7xl">Request your <em className="text-bronze">stay.</em></h1>
          <p className="mt-6 text-lg leading-relaxed text-obsidian/70">Share your dates and the occasion. We&apos;ll check live availability in our reservations system and reply personally.</p>
          <ol className="mt-10 space-y-5 border-l border-gold/50 pl-6 text-sm">
            <li><strong className="font-serif text-xl">1. Enquire</strong><br /><span className="text-obsidian/70">Tell us what you need.</span></li>
            <li><strong className="font-serif text-xl">2. We confirm availability</strong><br /><span className="text-obsidian/70">Checked against Atlas PMS — the single source of truth.</span></li>
            <li><strong className="font-serif text-xl">3. Secure your booking</strong><br /><span className="text-obsidian/70">Payment details are shared only after confirmation.</span></li>
          </ol>
        </div>
        <div className="rounded-[32px] bg-white/60 p-6 shadow-[0_40px_100px_-50px_rgba(17,18,15,0.35)] sm:p-10">
          <EnquiryForm defaultProperty={property} defaultDestination={destination} />
        </div>
      </div>
    </>
  );
}
