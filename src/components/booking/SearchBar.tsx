"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { format } from "date-fns";
import { CalendarDays, MapPin, Minus, Plus, Sparkles, Users } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { destinations, stayPreferences } from "@/lib/data";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { RangeCalendar, type Range } from "./RangeCalendar";

type State = { destination: string; range: Range; guests: number; preference: string };
const initial: State = { destination: "", range: {}, guests: 2, preference: "" };

function useSearch() {
  const [s, set] = useState<State>(initial);
  const router = useRouter();
  const submit = () => {
    const q = new URLSearchParams();
    if (s.destination) q.set("destination", s.destination);
    if (s.range.from) q.set("checkIn", format(s.range.from, "yyyy-MM-dd"));
    if (s.range.to) q.set("checkOut", format(s.range.to, "yyyy-MM-dd"));
    q.set("guests", String(s.guests));
    if (s.preference) q.set("preference", s.preference);
    track("search_availability", { destination: s.destination, guests: s.guests });
    router.push(`/properties?${q.toString()}#results`);
  };
  return { s, set, submit };
}

const fmt = (d?: Date) => (d ? format(d, "d MMM") : "Add date");

/** Desktop floating reservation bar. */
export function SearchBar({ className }: { className?: string }) {
  const { s, set, submit } = useSearch();
  const [open, setOpen] = useState<null | "dates" | "guests">(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(null);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, []);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <form
        role="search"
        aria-label="Check availability"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        className="grid border border-gold/40 bg-ivory grid-cols-[1.2fr_1fr_1fr_1fr_1.2fr_auto] items-stretch rounded-full p-2 text-obsidian shadow-[0_30px_80px_-30px_rgba(17,18,15,0.6)]"
      >
        <Field icon={MapPin} label="Destination">
          <select aria-label="Destination" value={s.destination} onChange={(e) => set({ ...s, destination: e.target.value })} className="w-full cursor-pointer appearance-none bg-transparent text-[15px] outline-none">
            <option value="">All destinations</option>
            {destinations.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
          </select>
        </Field>
        <Field icon={CalendarDays} label="Check-in">
          <button type="button" aria-expanded={open === "dates"} onClick={() => setOpen(open === "dates" ? null : "dates")} className="w-full truncate text-left text-[15px]">{fmt(s.range.from)}</button>
        </Field>
        <Field icon={CalendarDays} label="Check-out">
          <button type="button" aria-expanded={open === "dates"} onClick={() => setOpen(open === "dates" ? null : "dates")} className="w-full truncate text-left text-[15px]">{fmt(s.range.to)}</button>
        </Field>
        <Field icon={Users} label="Guests">
          <button type="button" aria-expanded={open === "guests"} onClick={() => setOpen(open === "guests" ? null : "guests")} className="w-full truncate text-left text-[15px]">{s.guests} guest{s.guests > 1 && "s"}</button>
        </Field>
        <Field icon={Sparkles} label="Occasion" last>
          <select aria-label="Stay or gathering preference" value={s.preference} onChange={(e) => set({ ...s, preference: e.target.value })} className="w-full cursor-pointer appearance-none bg-transparent text-[15px] outline-none">
            <option value="">Any occasion</option>
            {stayPreferences.map((p) => <option key={p}>{p}</option>)}
          </select>
        </Field>
        <Button type="submit" size="lg" className="rounded-full">Check Availability</Button>
      </form>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className={cn("absolute bottom-full z-30 mb-3 rounded-3xl bg-ivory p-6 text-obsidian shadow-2xl", open === "dates" ? "left-[18%] w-[640px]" : "left-[52%] w-72")}
          >
            {open === "dates" ? (
              <>
                <RangeCalendar value={s.range} onChange={(range) => { set({ ...s, range }); if (range.to) setOpen(null); }} />
                <p className="mt-4 text-xs text-obsidian/70">Dates are sent as an enquiry. Availability is confirmed by our reservations team via Atlas PMS.</p>
              </>
            ) : (
              <GuestStepper value={s.guests} onChange={(guests) => set({ ...s, guests })} />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({ icon: Icon, label, children, last }: { icon: React.ElementType; label: string; children: React.ReactNode; last?: boolean }) {
  return (
    <div className={cn("flex min-w-0 items-center gap-3 rounded-full px-4 py-2 transition hover:bg-ivory-2", !last && "border-r border-obsidian/10")}>
      <Icon className="h-4 w-4 shrink-0 text-bronze" aria-hidden />
      <div className="min-w-0 flex-1">
        <span className="field-label !mb-0">{label}</span>
        {children}
      </div>
    </div>
  );
}

export function GuestStepper({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="font-serif text-xl">Guests</p>
        <p className="text-xs text-obsidian/70">Adults & children</p>
      </div>
      <div className="flex items-center gap-4">
        <button type="button" aria-label="Fewer guests" onClick={() => onChange(Math.max(1, value - 1))} className="grid h-10 w-10 place-items-center rounded-full border border-obsidian/20"><Minus className="h-4 w-4" /></button>
        <span aria-live="polite" className="w-6 text-center text-lg">{value}</span>
        <button type="button" aria-label="More guests" onClick={() => onChange(Math.min(30, value + 1))} className="grid h-10 w-10 place-items-center rounded-full border border-obsidian/20"><Plus className="h-4 w-4" /></button>
      </div>
    </div>
  );
}

/** Mobile booking bottom sheet. */
export function MobileSearchSheet({ trigger }: { trigger: React.ReactNode }) {
  const { s, set, submit } = useSearch();
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>{trigger}</SheetTrigger>
      <SheetContent title="Find your stay">
        <form
          className="space-y-7 px-6 pb-10 pt-6"
          onSubmit={(e) => {
            e.preventDefault();
            setOpen(false);
            submit();
          }}
        >
          <div>
            <span className="field-label">Destination</span>
            <div className="grid grid-cols-2 gap-2">
              {[{ slug: "", name: "All" }, ...destinations].map((d) => (
                <button type="button" key={d.slug} aria-pressed={s.destination === d.slug} onClick={() => set({ ...s, destination: d.slug })} className={cn("rounded-full border py-3 text-sm transition", s.destination === d.slug ? "border-obsidian bg-obsidian text-ivory" : "border-obsidian/15")}>{d.name}</button>
              ))}
            </div>
          </div>
          <div>
            <span className="field-label">Dates · {fmt(s.range.from)} → {fmt(s.range.to)}</span>
            <RangeCalendar months={1} value={s.range} onChange={(range) => set({ ...s, range })} />
          </div>
          <GuestStepper value={s.guests} onChange={(guests) => set({ ...s, guests })} />
          <label className="block">
            <span className="field-label">Stay or gathering</span>
            <select value={s.preference} onChange={(e) => set({ ...s, preference: e.target.value })} className="field">
              <option value="">Any occasion</option>
              {stayPreferences.map((p) => <option key={p}>{p}</option>)}
            </select>
          </label>
          <Button type="submit" size="lg" className="w-full">Check Availability</Button>
          <p className="text-center text-xs text-obsidian/70">Demonstration search — no reservation is made.</p>
        </form>
      </SheetContent>
    </Sheet>
  );
}
