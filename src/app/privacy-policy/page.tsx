import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ContentPage, DRAFT_NOTICE } from "@/components/layout/ContentPage";

export const metadata: Metadata = pageMetadata({ title: "Privacy Policy", description: "How Aurevia Stays collects, uses and protects personal information.", path: "/privacy-policy" });

export default function Page() {
  return (
    <ContentPage title="Privacy" italic="policy" path="/privacy-policy" notice={DRAFT_NOTICE}>
      <h2>Information we collect</h2>
      <p>Details you provide in enquiry and contact forms, such as your name, email, phone number, travel dates and stay preferences.</p>
      <h2>How we use it</h2>
      <ul><li>To respond to enquiries and manage reservations</li><li>To share booking-related communication</li><li>To improve our website, with analytics used only where consented</li></ul>
      <h2>Sharing</h2>
      <p>We share information only with service providers needed to deliver your stay, such as our property management system, and as required by law.</p>
      <h2>Your choices</h2>
      <p>You may request access to, correction of or deletion of your personal information by contacting us.</p>
    </ContentPage>
  );
}
