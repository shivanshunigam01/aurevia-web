"use client";
import Link from "next/link";
import { useState } from "react";
import { differenceInCalendarDays, format } from "date-fns";
import { CalendarDays } from "lucide-react";
import type { Property } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { AvailabilityCalendar } from "@/components/booking/AvailabilityCalendar";
import { GuestStepper } from "@/components/booking/SearchBar";
import type { Range } from "@/components/booking/RangeCalendar";

function Summary({ p, range, guests, setGuests }: { p: Property; range: Range; guests: number; setGuests: (n: number) => void }) {
  const nights = range.from && range.to ? differenceInCalendarDays(range.to, range.from) : 0;
  const q = new URLSearchParams({ property: p.slug });
  return (
    <div className="space-y-5">
      <dl className="grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-2xl bg-white/60 p-4"><dt className="field-label">Check-in</dt><dd>{range.from ? format(range.from, "EEE d MMM") : "—"}</dd></div>
        <div className="rounded-2xl bg-white/60 p-4"><dt className="field-label">Check-out</dt><dd>{range.to ? format(range.to, "EEE d MMM") : "—"}</dd></div>
      </dl>
      <div className="rounded-2xl bg-white/60 p-4"><GuestStepper value={guests} onChange={(n) => setGuests(Math.min(p.guests, n))} /></div>
      <div className="flex items-baseline justify-between border-t border-obsidian/10 pt-4 text-sm">
        <span>{nights ? `${nights} night${nights > 1 ? "s" : ""}` : "Select dates"}</span>
        <span className="font-serif text-xl">Rate on request</span>
      </div>
      <Button asChild size="lg" className="w-full"><Link href={`/booking-enquiry?${q}`}>Request Availability</Link></Button>
      <p className="text-center text-xs leading-relaxed text-obsidian/70">You won&apos;t be charged. Our team confirms availability through Atlas PMS before any booking.</p>
    </div>
  );
}

export function BookingPanel({ p }: { p: Property }) {
  const [range, setRange] = useState<Range>({});
  const [guests, setGuests] = useState(2);
  return (
    <>
      <aside className="sticky top-28 hidden rounded-[28px] border border-obsidian/10 bg-ivory-2/60 p-7 shadow-[0_30px_80px_-40px_rgba(17,18,15,0.4)] lg:block" aria-label="Booking summary">
        <p className="eyebrow">Booking summary</p>
        <h2 className="mt-2 font-serif text-3xl">{p.name}</h2>
        <div className="my-6"><AvailabilityCalendarCompact slug={p.slug} range={range} setRange={setRange} /></div>
        <Summary p={p} range={range} guests={guests} setGuests={setGuests} />
      </aside>
      {/* Sticky mobile CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t border-obsidian/10 bg-ivory/95 px-5 py-3 backdrop-blur lg:hidden">
        <div>
          <p className="font-serif text-lg leading-tight">Rate on request</p>
          <p className="text-xs text-obsidian/70">Up to {p.guests} guests · demo</p>
        </div>
        <Sheet>
          <SheetTrigger asChild><Button size="md"><CalendarDays className="h-4 w-4" />Check Dates</Button></SheetTrigger>
          <SheetContent title="Check availability">
            <div className="space-y-6 p-6">
              <AvailabilityCalendar slug={p.slug} value={range} onChange={setRange} />
              <Summary p={p} range={range} guests={guests} setGuests={setGuests} />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}

function AvailabilityCalendarCompact({ slug, range, setRange }: { slug: string; range: Range; setRange: (r: Range) => void }) {
  return <AvailabilityCalendar slug={slug} value={range} onChange={setRange} />;
}
