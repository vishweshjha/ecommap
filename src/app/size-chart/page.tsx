import { Metadata } from "next";
import { generateSEO } from "@/lib/utils/seo";

export const metadata: Metadata = generateSEO({
  title: "Size Chart",
  description: "Find your size.",
  canonical: "/size-chart",
});

export default function SizeChartPage() {
  return (
    <div className="container py-8 lg:py-12 max-w-3xl">
      <h1
        className="text-3xl md:text-4xl font-sans font-semibold text-neutral-900 mb-8"
      >
        Size Chart
      </h1>
      <p className="text-neutral-600 mb-6">Refer to the size guide on each product page for measurements. When in doubt, we recommend sizing up.</p>
      <p className="text-sm text-neutral-500">Need help? Contact us at sales@namisropas.com.</p>
    </div>
  );
}
