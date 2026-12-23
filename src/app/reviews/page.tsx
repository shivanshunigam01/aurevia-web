import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { reviews } from "@/services";
import { ContentPage } from "@/components/layout/ContentPage";
import { GoogleRating, ReviewActions, ReviewPlaceholder } from "@/components/property/Reviews";

export const metadata: Metadata = pageMetadata({
  title: "Guest Reviews",
  description: "Read verified Google reviews from Aurevia Stays guests and share your own experience.",
  path: "/reviews",
  keywords: ["Aurevia reviews", "Aurevia Stays Google reviews", "guest testimonials"],
});

export default async function ReviewsPage() {
  const summary = await reviews.getSummary();
  return (
    <ContentPage title="Guest" italic="reviews" path="/reviews" intro="Every review shown here will come directly from our Google Business Profile.">
      <div className="not-prose space-y-10">
        <GoogleRating summary={summary} />
        <ul className="grid gap-6 sm:grid-cols-2">{[1, 2, 3, 4].map((n) => <li key={n}><ReviewPlaceholder n={n} /></li>)}</ul>
        <ReviewActions />
      </div>
    </ContentPage>
  );
}
