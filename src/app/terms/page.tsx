import { Metadata } from "next";
import { generateSEO } from "@/lib/utils/seo";

export const metadata: Metadata = generateSEO({
  title: "Terms & Conditions",
  description: "Terms of use for Nam's Ropa.",
  canonical: "/terms",
});

export default function TermsPage() {
  return (
    <div className="container py-8 lg:py-12 max-w-3xl">
      <h1
        className="text-3xl md:text-4xl font-sans font-semibold text-neutral-900 mb-8"
      >
        Terms & Conditions
      </h1>
      <div className="prose prose-neutral text-neutral-600 space-y-4">
        <p>By using this website, you agree to these terms.</p>
        <h2 className="text-xl font-semibold text-neutral-900 mt-8">Use of Site</h2>
        <p>You may use our site for lawful purposes only. You may not use our site to transmit harmful or illegal content.</p>
        <h2 className="text-xl font-semibold text-neutral-900 mt-8">Orders</h2>
        <p>We reserve the right to refuse or cancel orders. Prices and availability are subject to change.</p>
      </div>
    </div>
  );
}
