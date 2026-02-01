import { Metadata } from "next";
import { generateSEO } from "@/lib/utils/seo";

export const metadata: Metadata = generateSEO({
  title: "Payments & Shipping",
  description: "Shipping and payment information.",
  canonical: "/shipping",
});

export default function ShippingPage() {
  return (
    <div className="container py-8 lg:py-12 max-w-3xl">
      <h1
        className="text-3xl md:text-4xl font-sans font-semibold text-neutral-900 mb-8"
      >
        Payments & Shipping
      </h1>
      <div className="prose prose-neutral text-neutral-600 space-y-4">
        <h2 className="text-xl font-semibold text-neutral-900">Shipping</h2>
        <p>Complimentary express shipping on all orders over $250. Standard delivery: 5–7 business days.</p>
        <h2 className="text-xl font-semibold text-neutral-900 mt-8">Payment</h2>
        <p>We accept major credit cards and other payment methods at checkout.</p>
      </div>
    </div>
  );
}
