import Link from "next/link";
import { destinations, properties } from "@/lib/data";
import { site } from "@/lib/site";
import { GoogleIcon, InstagramIcon } from "@/components/ui/icons";

const cols = [
  { title: "Experiences", links: [["Experiences", "/experiences"], ["Celebrations & Events", "/celebrations-events"], ["Corporate Retreats", "/corporate-retreats"], ["Guest Reviews", "/reviews"]] },
  { title: "Aurevia", links: [["About Aurevia", "/about"], ["All Stays", "/properties"], ["Booking Enquiry", "/booking-enquiry"], ["Contact", "/contact"], ["FAQs", "/faqs"]] },
  { title: "Policies", links: [["Cancellation Policy", "/cancellation-policy"], ["Privacy Policy", "/privacy-policy"], ["Terms & Conditions", "/terms"]] },
] as const;

export function Footer({ logo }: { logo: React.ReactNode }) {
  return (
    <footer className="bg-obsidian pb-28 pt-20 text-ivory/70 lg:pb-10">
      <div className="container-lux">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_repeat(4,1fr)]">
          <div>
            <div className="text-ivory">{logo}</div>
            <p className="mt-6 font-serif text-2xl italic text-gold-soft">{site.tagline}</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">Premium B&B and private stays across Dehradun and Delhi NCR. More destinations coming soon.</p>
            <div className="mt-6 flex gap-3">
              <SocialLink href={site.social.instagramUrl} label="Aurevia Stays on Instagram"><InstagramIcon /></SocialLink>
              <SocialLink href={site.google.reviewsUrl} label="Aurevia Stays on Google"><GoogleIcon /></SocialLink>
            </div>
          </div>
          <div>
            <h2 className="eyebrow !text-gold">Destinations</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {destinations.map((d) => (
                <li key={d.slug}><Link className="hover:text-gold" href={`/properties/${d.slug}`}>{d.name} <span className="text-ivory/70">· {d.propertyCount}</span></Link></li>
              ))}
              <li className="text-ivory/70">More coming soon</li>
            </ul>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h2 className="eyebrow !text-gold">{c.title}</h2>
              <ul className="mt-5 space-y-3 text-sm">
                {c.links.map(([l, h]) => (<li key={h}><Link className="hover:text-gold" href={h}>{l}</Link></li>))}
              </ul>
            </div>
          ))}
        </div>
        <div className="gold-rule my-12 opacity-40" />
        <div className="grid gap-6 text-sm md:grid-cols-3">
          <p><span className="eyebrow mr-2 !text-ivory/70">Phone</span>{site.contact.phone || "To be confirmed"}</p>
          <p><span className="eyebrow mr-2 !text-ivory/70">Email</span>{site.contact.email || "To be confirmed"}</p>
          <p><span className="eyebrow mr-2 !text-ivory/70">Stays</span>{properties.length} demonstration listings</p>
        </div>
        <div className="mt-10 flex flex-col gap-3 text-xs text-ivory/70 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Design mockup · Property data, imagery and availability shown are for demonstration only.</p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  const cls = "grid h-11 w-11 place-items-center rounded-full border border-ivory/20 transition hover:border-gold hover:text-gold";
  if (!href) return <span className={`${cls} opacity-50`} title={`${label} — link to be supplied`} aria-label={`${label} (link to be supplied)`}>{children}</span>;
  return <a href={href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={label}>{children}</a>;
}
