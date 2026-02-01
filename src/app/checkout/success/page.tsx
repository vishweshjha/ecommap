import { Metadata } from "next";
import Link from "@/components/atoms/Link";
import { generateSEO } from "@/lib/utils/seo";

export const metadata: Metadata = generateSEO({
  title: "Order Confirmed",
  description: "Thank you for your order.",
  canonical: "/checkout/success",
});

function generateOrderId() {
  return "NR-" + Date.now().toString(36).toUpperCase();
}

export default function CheckoutSuccessPage() {
  const orderId = generateOrderId();

  return (
    <div className="container py-16 lg:py-24 text-center max-w-xl mx-auto">
      <h1
        className="text-3xl md:text-4xl font-sans font-semibold text-neutral-900 mb-4"
      >
        Thank you for your order
      </h1>
      <p className="text-neutral-600 mb-2">
        Your order has been received. We&apos;ll send you an email when it ships.
      </p>
      <p className="text-sm font-medium text-neutral-900 mb-8">
        Order number: <span className="tracking-wider">{orderId}</span>
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          href="/products/women"
          variant="button"
          className="bg-neutral-900 text-white hover:bg-neutral-800"
        >
          Continue Shopping
        </Link>
        <Link
          href="/account"
          className="inline-flex items-center justify-center px-6 py-3 border border-neutral-900 text-neutral-900 text-sm font-medium tracking-widest uppercase hover:bg-neutral-100 transition-colors"
        >
          View Account
        </Link>
      </div>
    </div>
  );
}
