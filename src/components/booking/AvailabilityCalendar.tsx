"use client";
import { useEffect, useState } from "react";
import { addMonths, format } from "date-fns";
import { pms, type AvailabilityResult } from "@/services";
import { RangeCalendar, type Range } from "./RangeCalendar";

export function AvailabilityCalendar({ slug, value, onChange }: { slug: string; value: Range; onChange: (r: Range) => void }) {
  const [data, setData] = useState<AvailabilityResult | null>(null);
  useEffect(() => {
    const now = new Date();
    pms.getAvailability({ propertySlug: slug, from: format(now, "yyyy-MM-dd"), to: format(addMonths(now, 12), "yyyy-MM-dd") }).then(setData);
  }, [slug]);
  return (
    <div>
      {data?.isDemo && (
        <p className="demo-badge mb-4">Demo availability · not live</p>
      )}
      <RangeCalendar value={value} onChange={onChange} status={data?.days} />
      <div className="mt-4 flex flex-wrap gap-5 text-xs text-obsidian/70">
        <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full border border-obsidian/30" /> Open for enquiry</span>
        <span className="flex items-center gap-2"><span className="text-obsidian/45 line-through">12</span> Unavailable (sample)</span>
      </div>
    </div>
  );
}
