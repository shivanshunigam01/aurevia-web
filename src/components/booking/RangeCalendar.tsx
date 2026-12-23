"use client";
import { useMemo, useState } from "react";
import { addDays, addMonths, endOfMonth, format, isAfter, isBefore, isSameDay, startOfMonth, startOfWeek, startOfDay } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type Range = { from?: Date; to?: Date };
type DayStatus = "available" | "unavailable" | "unknown";

/**
 * Accessible date-range picker. Arrow keys move focus, Enter/Space selects.
 * Optional `status` paints demo availability (never authoritative).
 */
export function RangeCalendar({
  value,
  onChange,
  months = 2,
  status,
}: {
  value: Range;
  onChange: (r: Range) => void;
  months?: 1 | 2;
  status?: Record<string, DayStatus>;
}) {
  const today = startOfDay(new Date());
  const [cursor, setCursor] = useState(startOfMonth(value.from ?? today));
  const [hover, setHover] = useState<Date>();
  const [focus, setFocus] = useState<Date>(value.from ?? today);

  const pick = (d: Date) => {
    if (isBefore(d, today)) return;
    if (status?.[format(d, "yyyy-MM-dd")] === "unavailable") return;
    if (!value.from || value.to || isBefore(d, value.from)) onChange({ from: d, to: undefined });
    else if (isSameDay(d, value.from)) onChange({ from: d, to: undefined });
    else onChange({ from: value.from, to: d });
  };

  const onKey = (e: React.KeyboardEvent) => {
    const map: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    if (map[e.key] !== undefined) {
      e.preventDefault();
      const n = addDays(focus, map[e.key]);
      setFocus(n);
      if (isBefore(n, cursor)) setCursor(startOfMonth(n));
      if (isAfter(n, endOfMonth(addMonths(cursor, months - 1)))) setCursor(startOfMonth(addMonths(n, 1 - months)));
      requestAnimationFrame(() => document.querySelector<HTMLButtonElement>(`[data-day="${format(n, "yyyy-MM-dd")}"]`)?.focus());
    }
  };

  return (
    <div className="select-none" onKeyDown={onKey}>
      <div className="mb-3 flex items-center justify-between">
        <button type="button" aria-label="Previous month" onClick={() => setCursor(addMonths(cursor, -1))} disabled={!isAfter(cursor, today)} className="grid h-9 w-9 place-items-center rounded-full border border-obsidian/15 disabled:opacity-30">
          <ChevronLeft className="h-4 w-4" />
        </button>
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-obsidian/70">Select check-in & check-out</p>
        <button type="button" aria-label="Next month" onClick={() => setCursor(addMonths(cursor, 1))} className="grid h-9 w-9 place-items-center rounded-full border border-obsidian/15">
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
      <div className={cn("grid gap-8", months === 2 && "md:grid-cols-2")}>
        {Array.from({ length: months }, (_, i) => (
          <Month key={i} month={addMonths(cursor, i)} {...{ value, hover, setHover, pick, today, focus, status }} className={i === 1 ? "hidden md:block" : ""} />
        ))}
      </div>
    </div>
  );
}

function Month({ month, value, hover, setHover, pick, today, focus, status, className }: {
  month: Date; value: Range; hover?: Date; setHover: (d?: Date) => void; pick: (d: Date) => void; today: Date; focus: Date; status?: Record<string, DayStatus>; className?: string;
}) {
  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(month), { weekStartsOn: 1 });
    return Array.from({ length: 42 }, (_, i) => addDays(start, i));
  }, [month]);
  const end = value.to ?? (value.from && hover && isAfter(hover, value.from) ? hover : undefined);

  return (
    <div className={className}>
      <p className="mb-3 text-center font-serif text-xl">{format(month, "MMMM yyyy")}</p>
      <div role="grid" aria-label={format(month, "MMMM yyyy")} className="grid grid-cols-7 gap-y-1 text-center">
        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
          <span key={d} role="columnheader" className="pb-2 text-[11px] font-semibold uppercase tracking-widest text-obsidian/70">{d}</span>
        ))}
        {days.map((d) => {
          const key = format(d, "yyyy-MM-dd");
          const outside = d.getMonth() !== month.getMonth();
          const past = isBefore(d, today);
          const blocked = status?.[key] === "unavailable";
          const isStart = value.from && isSameDay(d, value.from);
          const isEnd = end && isSameDay(d, end);
          const inRange = value.from && end && isAfter(d, value.from) && isBefore(d, end);
          if (outside) return <span key={key} aria-hidden />;
          return (
            <button
              key={key}
              type="button"
              role="gridcell"
              data-day={key}
              tabIndex={isSameDay(d, focus) ? 0 : -1}
              disabled={past || blocked}
              aria-selected={!!(isStart || isEnd || inRange)}
              aria-label={`${format(d, "EEEE d MMMM yyyy")}${blocked ? ", unavailable (demo)" : ""}`}
              onClick={() => pick(d)}
              onMouseEnter={() => setHover(d)}
              className={cn(
                "relative mx-auto grid h-10 w-full place-items-center text-sm transition",
                inRange && "bg-gold/20",
                (isStart || isEnd) && "z-10 rounded-full bg-obsidian text-ivory",
                isStart && end && "rounded-r-none",
                isEnd && "rounded-l-none",
                !isStart && !isEnd && !past && !blocked && "hover:rounded-full hover:ring-1 hover:ring-gold",
                past && "text-obsidian/45",
                blocked && "text-obsidian/45 line-through",
              )}
            >
              {d.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
