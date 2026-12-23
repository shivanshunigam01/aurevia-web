import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ContentPage, DRAFT_NOTICE } from "@/components/layout/ContentPage";

export const metadata: Metadata = pageMetadata({ title: "Terms and Conditions", description: "Terms and conditions for using the Aurevia Stays website and booking services.", path: "/terms" });

export default function Page() {
  return (
    <ContentPage title="Terms &" italic="conditions" path="/terms" notice={DRAFT_NOTICE}>
      <h2>Use of this website</h2>
      <p>Information on this website is provided for general guidance. Property details, imagery and availability are confirmed only through a written booking confirmation.</p>
      <h2>Enquiries and bookings</h2>
      <p>Submitting an enquiry does not create a reservation. A booking is confirmed only when our team confirms it in writing.</p>
      <h2>Guest conduct</h2>
      <p>Guests agree to follow each property&apos;s house rules, including occupancy limits and event policies.</p>
      <h2>Liability</h2>
      <p>To the extent permitted by law, Aurevia Stays is not liable for indirect losses arising from use of this website.</p>
    </ContentPage>
  );
}
