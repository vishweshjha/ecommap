import { Metadata } from "next";
import { generateSEO } from "@/lib/utils/seo";

export const metadata: Metadata = generateSEO({
  title: "Return & Exchange",
  description: "Return and exchange policy.",
  canonical: "/returns",
});

export default function ReturnsPage() {
  return (
    <div className="container py-8 lg:py-12 max-w-3xl">
      <h1
        className="text-3xl md:text-4xl font-sans font-semibold text-neutral-900 mb-8"
      >
        Return & Exchange
      </h1>
      <div className="prose prose-neutral text-neutral-600 space-y-4">
        <p>
          We want you to love your purchase. If you&apos;re not satisfied, you may return or
          exchange most unworn, unwashed items within 30 days of delivery.
        </p>
        <h2 className="text-xl font-semibold text-neutral-900 mt-8">How to Return</h2>
        <p>Contact us at sales@namisropas.com with your order number. We&apos;ll provide a prepaid return label and instructions.</p>
        <h2 className="text-xl font-semibold text-neutral-900 mt-8">Refunds</h2>
        <p>Refunds are processed within 5–10 business days after we receive your return.</p>
      </div>
    </div>
  );
}
