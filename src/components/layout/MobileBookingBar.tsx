"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays } from "lucide-react";
import { MobileSearchSheet } from "@/components/booking/SearchBar";

/** Sticky booking CTA on small screens. Property pages render their own. */
export function MobileBookingBar() {
  const pathname = usePathname();
  if (pathname.startsWith("/stays/") || pathname === "/booking-enquiry") return null;
  return (
    <div className="fixed inset-x-3 bottom-3 z-40 flex items-center gap-2 rounded-full glass-dark p-1.5 pl-5 text-ivory shadow-2xl lg:hidden">
      <CalendarDays className="h-4 w-4 text-gold" aria-hidden />
      <MobileSearchSheet trigger={<button className="flex-1 text-left text-sm">Where & when?</button>} />
      <Link href="/booking-enquiry" className="rounded-full bg-gold px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-obsidian">Enquire</Link>
    </div>
  );
}
