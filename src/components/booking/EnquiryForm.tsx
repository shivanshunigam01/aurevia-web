"use client";
import { useState } from "react";
import { format } from "date-fns";
import { CheckCircle2, Info } from "lucide-react";
import { destinations, properties, stayPreferences } from "@/lib/data";
import { pms } from "@/services";
import { track } from "@/lib/track";
import { Button } from "@/components/ui/button";
import { RangeCalendar, type Range } from "./RangeCalendar";
import { GuestStepper } from "./SearchBar";

export function EnquiryForm({ defaultProperty, defaultDestination, compact }: { defaultProperty?: string; defaultDestination?: string; compact?: boolean }) {
  const [range, setRange] = useState<Range>({});
  const [guests, setGuests] = useState(2);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ref, setRef] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const errs: Record<string, string> = {};
    if (v("name").length < 2) errs.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(v("email"))) errs.email = "Please enter a valid email.";
    if (!/^[+\d][\d\s-]{7,}$/.test(v("phone"))) errs.phone = "Please enter a valid phone number.";
    if (!v("consent")) errs.consent = "Please accept to continue.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setBusy(true);
    const receipt = await pms.submitEnquiry({
      name: v("name"), email: v("email"), phone: v("phone"),
      destination: v("destination") || undefined, propertySlug: v("property") || undefined,
      checkIn: range.from && format(range.from, "yyyy-MM-dd"), checkOut: range.to && format(range.to, "yyyy-MM-dd"),
      guests, preference: v("preference") || undefined, message: v("message") || undefined,
    });
    track("enquiry_submitted", { property: v("property") });
    setBusy(false);
    setRef(receipt.reference);
  }

  if (ref) {
    return (
      <div role="status" className="rounded-3xl border border-gold/40 bg-white/60 p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-olive" aria-hidden />
        <h3 className="mt-4 font-serif text-3xl">Enquiry captured — demo mode</h3>
        <p className="mx-auto mt-3 max-w-md text-sm text-obsidian/80">
          This is a demonstration. Nothing has been sent and <strong>no reservation has been made</strong>. In the live site, our team will check availability in Atlas PMS and reply to confirm.
        </p>
        <p className="mt-4 text-xs uppercase tracking-[0.14em] text-bronze">Demo reference {ref}</p>
        <Button variant="link" className="mt-4" onClick={() => setRef(null)}>Start a new enquiry</Button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-8">
      <div className="flex items-start gap-3 rounded-2xl bg-olive/10 p-4 text-sm text-olive">
        <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
        <p>Demonstration form. Submitting does not send data or confirm a booking.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Input name="name" label="Full name" autoComplete="name" error={errors.name} />
        <Input name="email" label="Email" type="email" autoComplete="email" error={errors.email} />
        <Input name="phone" label="Phone" type="tel" autoComplete="tel" error={errors.phone} />
        <label className="block">
          <span className="field-label">Occasion</span>
          <select name="preference" className="field" defaultValue="">
            <option value="">Select</option>
            {stayPreferences.map((p) => <option key={p}>{p}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="field-label">Destination</span>
          <select name="destination" className="field" defaultValue={defaultDestination ?? ""}>
            <option value="">Any destination</option>
            {destinations.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="field-label">Property</span>
          <select name="property" className="field" defaultValue={defaultProperty ?? ""}>
            <option value="">Help me choose</option>
            {properties.map((p) => <option key={p.slug} value={p.slug}>{p.name} · {p.area}</option>)}
          </select>
        </label>
      </div>
      <div>
        <span className="field-label">Dates {range.from && `· ${format(range.from, "d MMM")}${range.to ? ` → ${format(range.to, "d MMM")}` : ""}`}</span>
        <div className="rounded-3xl border border-obsidian/10 bg-white/50 p-5">
          <RangeCalendar months={compact ? 1 : 2} value={range} onChange={setRange} />
        </div>
      </div>
      <div className="rounded-3xl border border-obsidian/10 bg-white/50 p-5"><GuestStepper value={guests} onChange={setGuests} /></div>
      <label className="block">
        <span className="field-label">Tell us about your stay</span>
        <textarea name="message" rows={4} className="field resize-none" placeholder="Celebration details, arrival time, special requests…" />
      </label>
      <label className="flex items-start gap-3 text-sm text-obsidian/70">
        <input type="checkbox" name="consent" value="yes" className="mt-1 h-4 w-4 accent-[#80552E]" />
        <span>I agree to be contacted about this enquiry and accept the privacy policy.{errors.consent && <span className="block text-red-700">{errors.consent}</span>}</span>
      </label>
      <Button type="submit" size="lg" variant="dark" disabled={busy} className="w-full sm:w-auto">{busy ? "Sending…" : "Send Enquiry"}</Button>
    </form>
  );
}

function Input({ name, label, error, ...rest }: { name: string; label: string; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = `f-${name}`;
  return (
    <div>
      <label htmlFor={id} className="field-label">{label}</label>
      <input id={id} name={name} className="field" aria-invalid={!!error} aria-describedby={error ? `${id}-e` : undefined} {...rest} />
      {error && <p id={`${id}-e`} className="mt-1 text-xs text-red-700">{error}</p>}
    </div>
  );
}
