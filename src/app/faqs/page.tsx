import type { Metadata } from "next";
import { faqPageLd, pageMetadata } from "@/lib/seo";
import { ContentPage } from "@/components/layout/ContentPage";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "FAQs",
  description: "Answers to common questions about booking Aurevia Stays, events, check-in and cancellations.",
  path: "/faqs",
  keywords: ["Aurevia FAQs", "booking Aurevia Stays", "cancellation policy", "event policy stays"],
});

const faqs = [
  {
    question: "How do I book an Aurevia stay?",
    answer:
      "Send a booking enquiry with your dates and guest count. Our team checks availability in our reservations system and replies to confirm.",
  },
  {
    question: "Is availability shown on the website live?",
    answer:
      "Not in this mockup. On the live site, availability will come from our property management system. Dates shown here are demonstration only.",
  },
  {
    question: "Can I host a celebration or event?",
    answer:
      "Some properties welcome gatherings on approval. Each home has its own approved policy covering guest numbers, timings and noise.",
  },
  {
    question: "Where are your properties?",
    answer: "Six in Dehradun, two in Noida and one in Faridabad. More destinations are coming soon.",
  },
  {
    question: "Do you host corporate retreats?",
    answer: "Yes. Tell us your group size and dates and we'll recommend suitable homes.",
  },
  {
    question: "What is the cancellation policy?",
    answer:
      "See our cancellation policy page. Terms for each booking are confirmed in writing at the time of reservation.",
  },
];

export default function FaqsPage() {
  return (
    <ContentPage title="Frequently asked" italic="questions" path="/faqs">
      <div className="not-prose divide-y divide-obsidian/10 border-y border-obsidian/10">
        {faqs.map((f) => (
          <details key={f.question} className="group py-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-serif text-2xl">
              {f.question}
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-obsidian/15 transition group-open:rotate-45" aria-hidden>
                +
              </span>
            </summary>
            <p className="mt-4 leading-relaxed text-obsidian/70">{f.answer}</p>
          </details>
        ))}
      </div>
      <JsonLd data={faqPageLd(faqs)} />
    </ContentPage>
  );
}
