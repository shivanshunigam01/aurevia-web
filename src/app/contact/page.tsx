import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { destinations } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { EnquiryForm } from "@/components/booking/EnquiryForm";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Contact Aurevia Stays about stays, celebrations and corporate retreats in Dehradun, Noida and Faridabad.",
  path: "/contact",
  keywords: ["contact Aurevia Stays", "book Aurevia", "Aurevia enquiry"],
});

export default function ContactPage() {
  const items = [
    { icon: Phone, label: "Phone", v: site.contact.phone || "To be confirmed" },
    { icon: Mail, label: "Email", v: site.contact.email || "To be confirmed" },
    { icon: MapPin, label: "Destinations", v: destinations.map((d) => d.name).join(" · ") },
  ];
  return (
    <>
      <div className="bg-obsidian pb-16 pt-40 text-ivory">
        <div className="container-lux">
          <Breadcrumbs light items={[{ name: "Contact", path: "/contact" }]} />
          <h1 className="display mt-8 text-5xl sm:text-7xl">We&apos;d love to <em className="text-gold-soft">host you.</em></h1>
          <dl className="mt-12 grid gap-6 md:grid-cols-3">
            {items.map((i) => (
              <div key={i.label} className="glass-dark rounded-[24px] p-6">
                <i.icon className="h-5 w-5 text-gold" aria-hidden />
                <dt className="mt-4 text-xs uppercase tracking-[0.14em] text-ivory/70">{i.label}</dt>
                <dd className="mt-1 font-serif text-2xl">{i.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="container-lux grid gap-12 py-20 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="font-serif text-4xl">Send a message</h2>
          <p className="mt-4 text-obsidian/80">For quick questions, see our <Link className="text-bronze underline" href="/faqs">FAQs</Link>.</p>
        </div>
        <EnquiryForm compact />
      </div>
    </>
  );
}
