import { Metadata } from "next";
import { generateSEO } from "@/lib/utils/seo";

export const metadata: Metadata = generateSEO({
  title: "FAQ",
  description: "Frequently asked questions.",
  canonical: "/faq",
});

const faqs = [
  { q: "What is your return policy?", a: "Unworn, unwashed items may be returned within 30 days. Contact sales@namisropas.com for a return label." },
  { q: "Do you offer international shipping?", a: "We currently ship within the United States. International shipping is coming soon." },
  { q: "How can I track my order?", a: "You'll receive a tracking link by email once your order ships." },
  { q: "What payment methods do you accept?", a: "We accept major credit cards and other methods shown at checkout." },
];

export default function FAQPage() {
  return (
    <div className="container py-8 lg:py-12 max-w-3xl">
      <h1
        className="text-3xl md:text-4xl font-sans font-semibold text-neutral-900 mb-8"
      >
        FAQ
      </h1>
      <dl className="space-y-6">
        {faqs.map((faq, i) => (
          <div key={i}>
            <dt className="font-medium text-neutral-900 mb-2">{faq.q}</dt>
            <dd className="text-neutral-600 text-sm">{faq.a}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
