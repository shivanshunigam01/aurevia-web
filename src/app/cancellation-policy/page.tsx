import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ContentPage, DRAFT_NOTICE } from "@/components/layout/ContentPage";

export const metadata: Metadata = pageMetadata({ title: "Cancellation Policy", description: "Cancellation and modification terms for Aurevia Stays bookings.", path: "/cancellation-policy" });

export default function Page() {
  return (
    <ContentPage title="Cancellation" italic="policy" path="/cancellation-policy" notice={DRAFT_NOTICE}>
      <h2>Overview</h2>
      <p>Cancellation terms may vary by property, season and booking type. The terms that apply to your booking are confirmed in writing at the time of reservation.</p>
      <h2>Modifications</h2>
      <p>Date changes are subject to availability and are handled by our reservations team.</p>
      <h2>Events and gatherings</h2>
      <p>Bookings that include an approved event may carry separate terms, which will be shared before confirmation.</p>
      <h2>Refunds</h2>
      <p>Where a refund applies, it is processed to the original payment method within the timeframe stated in your booking confirmation.</p>
    </ContentPage>
  );
}
