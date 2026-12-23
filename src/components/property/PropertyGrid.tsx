"use client";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { destinations, properties, type DestinationSlug } from "@/lib/data";
import { cn } from "@/lib/utils";
import { PropertyCard } from "./PropertyCard";
import { Reveal } from "@/components/motion/Reveal";

type Kind = "all" | "stay" | "gathering";

export function PropertyGrid({ lockDestination }: { lockDestination?: DestinationSlug }) {
  const params = useSearchParams();
  const [dest, setDest] = useState<string>(lockDestination ?? params.get("destination") ?? "all");
  const [guests, setGuests] = useState<number>(Number(params.get("guests")) || 1);
  const pref = params.get("preference") ?? "";
  const [kind, setKind] = useState<Kind>(/celebration|gathering|corporate/i.test(pref) ? "gathering" : "all");

  const list = useMemo(
    () =>
      properties.filter(
        (p) =>
          (dest === "all" || p.destination === dest) &&
          p.guests >= guests &&
          (kind === "all" || p.stayType === "both" || p.stayType === kind),
      ),
    [dest, guests, kind],
  );
  const checkIn = params.get("checkIn");
  const checkOut = params.get("checkOut");

  return (
    <div id="results" className="scroll-mt-28">
      <div className="mb-10 flex flex-col gap-5 rounded-[28px] border border-obsidian/10 bg-white/50 p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3 text-sm">
          <SlidersHorizontal className="h-4 w-4 text-bronze" aria-hidden />
          <span aria-live="polite"><strong>{list.length}</strong> {list.length === 1 ? "stay" : "stays"}{checkIn && ` · ${checkIn}${checkOut ? ` → ${checkOut}` : ""}`}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {!lockDestination && (
            <div role="group" aria-label="Destination" className="flex flex-wrap gap-2">
              {[{ slug: "all", name: "All" }, ...destinations].map((d) => (
                <Chip key={d.slug} active={dest === d.slug} onClick={() => setDest(d.slug)}>{d.name}</Chip>
              ))}
            </div>
          )}
          <div role="group" aria-label="Stay type" className="flex flex-wrap gap-2">
            {(["all", "stay", "gathering"] as Kind[]).map((k) => (
              <Chip key={k} active={kind === k} onClick={() => setKind(k)}>{k === "all" ? "Any type" : k === "stay" ? "Stays" : "Gatherings"}</Chip>
            ))}
          </div>
          <label className="flex items-center gap-2 rounded-full border border-obsidian/15 px-4 py-2 text-sm">
            <span className="text-obsidian/70">Guests</span>
            <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="bg-transparent outline-none">
              {[1, 2, 4, 6, 8, 10, 12].map((n) => <option key={n} value={n}>{n}+</option>)}
            </select>
          </label>
        </div>
      </div>
      {list.length ? (
        <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={(i % 3) * 0.08}><PropertyCard p={p} priority={i < 3} /></Reveal>
          ))}
        </ul>
      ) : (
        <p className="py-20 text-center font-serif text-2xl text-obsidian/70">No stays match these filters yet — try fewer guests or another destination.</p>
      )}
    </div>
  );
}

function Chip({ active, children, onClick }: { active: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button type="button" aria-pressed={active} onClick={onClick} className={cn("rounded-full border px-4 py-2 text-sm transition", active ? "border-obsidian bg-obsidian text-ivory" : "border-obsidian/15 hover:border-gold")}>
      {children}
    </button>
  );
}
