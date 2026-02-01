import { Metadata } from "next";
import { generateSEO } from "@/lib/utils/seo";

export const metadata: Metadata = generateSEO({
  title: "Privacy Policy",
  description: "Nam's Ropa privacy policy.",
  canonical: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="container py-8 lg:py-12 max-w-3xl">
      <h1
        className="text-3xl md:text-4xl font-sans font-semibold text-neutral-900 mb-8"
      >
        Privacy Policy
      </h1>
      <div className="prose prose-neutral text-neutral-600 space-y-4">
        <p>Last updated: {new Date().toLocaleDateString("en-US")}</p>
        <p>
          Nam&apos;s Ropa (&quot;we&quot;) respects your privacy. This policy describes how we collect,
          use, and protect your personal information when you use our website and services.
        </p>
        <h2 className="text-xl font-semibold text-neutral-900 mt-8">Information We Collect</h2>
        <p>
          We collect information you provide when placing orders, creating an account, or
          contacting us, including name, email, shipping address, and payment details.
        </p>
        <h2 className="text-xl font-semibold text-neutral-900 mt-8">How We Use Your Information</h2>
        <p>
          We use your information to process orders, communicate with you, improve our
          services, and comply with legal obligations.
        </p>
        <h2 className="text-xl font-semibold text-neutral-900 mt-8">Contact</h2>
        <p>For privacy-related questions, contact us at sales@namisropas.com.</p>
      </div>
    </div>
  );
}
