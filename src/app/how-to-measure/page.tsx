import { Metadata } from "next";
import { generateSEO } from "@/lib/utils/seo";

export const metadata: Metadata = generateSEO({
  title: "How to Measure",
  description: "How to measure yourself for the best fit.",
  canonical: "/how-to-measure",
});

export default function HowToMeasurePage() {
  return (
    <div className="container py-8 lg:py-12 max-w-3xl">
      <h1
        className="text-3xl md:text-4xl font-sans font-semibold text-neutral-900 mb-8"
      >
        How to Measure
      </h1>
      <div className="prose prose-neutral text-neutral-600 space-y-4">
        <p>Use a soft tape measure and keep it snug but not tight.</p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong className="text-neutral-900">Bust:</strong> Around the fullest part of your chest.</li>
          <li><strong className="text-neutral-900">Waist:</strong> Around your natural waistline.</li>
          <li><strong className="text-neutral-900">Hips:</strong> Around the fullest part of your hips.</li>
        </ul>
      </div>
    </div>
  );
}
