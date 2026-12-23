import { Quote, Star } from "lucide-react";
import type { GoogleReviewSummary } from "@/services";
import { site } from "@/lib/site";
import { GoogleIcon } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";

/** Reusable Google rating. Shows a labelled placeholder until verified data is connected. */
export function GoogleRating({ summary, light }: { summary: GoogleReviewSummary; light?: boolean }) {
  const verified = summary.verified && summary.rating !== null;
  return (
    <div className={`inline-flex items-center gap-4 rounded-full border px-5 py-3 ${light ? "border-ivory/20" : "border-obsidian/15"}`}>
      <GoogleIcon className="h-6 w-6" />
      <div className="flex items-center gap-1" aria-label={verified ? `Rated ${summary.rating} out of 5` : "Rating not yet connected"}>
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} className={`h-4 w-4 ${verified && i < Math.round(summary.rating!) ? "fill-gold text-gold" : "text-current opacity-25"}`} aria-hidden />
        ))}
      </div>
      <span className="text-sm">{verified ? summary.rating!.toFixed(1) : "Rating pending"}</span>
      <ReviewCount count={summary.count} />
    </div>
  );
}

export function ReviewCount({ count }: { count: number | null }) {
  return <span className="text-xs opacity-60">{count !== null ? `${count} Google reviews` : "Awaiting Google connection"}</span>;
}

export function ReviewPlaceholder({ n }: { n: number }) {
  return (
    <figure className="flex h-full flex-col rounded-[28px] border border-dashed border-gold/50 bg-white/40 p-8">
      <div className="flex items-center justify-between">
        <Quote className="h-8 w-8 text-gold" aria-hidden />
        <span className="demo-badge">Placeholder {n}</span>
      </div>
      <blockquote className="mt-6 flex-1 font-serif text-2xl leading-snug text-obsidian/70">
        A verified Google review will appear here once the Google Business Profile is connected.
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3 text-sm text-obsidian/70">
        <span className="h-10 w-10 rounded-full bg-obsidian/10" aria-hidden /> Guest name · Date
      </figcaption>
    </figure>
  );
}

export function ReviewActions({ light }: { light?: boolean }) {
  const read = site.google.reviewsUrl;
  const write = site.google.writeReviewUrl;
  return (
    <div className="flex flex-wrap gap-3">
      {read ? (
        <Button asChild variant={light ? "gold" : "dark"}><a href={read} target="_blank" rel="noopener noreferrer">Read Google Reviews</a></Button>
      ) : (
        <Button variant={light ? "gold" : "dark"} disabled title="Google profile link to be supplied">Read Google Reviews</Button>
      )}
      {write ? (
        <Button asChild variant={light ? "ghostLight" : "outline"}><a href={write} target="_blank" rel="noopener noreferrer">Leave a Review</a></Button>
      ) : (
        <Button variant={light ? "ghostLight" : "outline"} disabled title="Review link to be supplied">Leave a Review</Button>
      )}
    </div>
  );
}
