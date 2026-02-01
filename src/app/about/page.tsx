import { Metadata } from "next";
import Image from "next/image";
import { generateSEO } from "@/lib/utils/seo";

export const metadata: Metadata = generateSEO({
  title: "About Us",
  description: "Our story, values, and commitment to sustainable luxury.",
  canonical: "/about",
});

export default function AboutPage() {
  return (
    <div className="container py-8 lg:py-16">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-sans font-semibold text-neutral-900 mb-6">
          Who We Are
        </h1>
        <p className="text-neutral-600 leading-relaxed mb-8">
          Nam&apos;s Ropa was born from a belief that luxury should be quiet, lasting, and
          responsible. We create apparel with meticulous attention to detail, honoring both
          the artisan&apos;s skill and the beauty of nature. Every piece is designed to
          outlive trends and become a staple in your wardrobe.
        </p>
        <div className="relative aspect-[16/10] rounded-lg overflow-hidden bg-neutral-100 mb-10">
          <Image
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&q=80"
            alt="Our atelier"
            fill
            sizes="(max-width: 768px) 100vw, 896px"
            className="object-cover"
          />
        </div>
        <h2 className="text-2xl font-sans font-semibold text-neutral-900 mb-4">
          Our Values
        </h2>
        <ul className="space-y-3 text-neutral-600">
          <li><strong className="text-neutral-900">Quality over quantity</strong> — We use premium materials and construction so each piece lasts.</li>
          <li><strong className="text-neutral-900">Sustainable practices</strong> — From sourcing to packaging, we minimize our environmental impact.</li>
          <li><strong className="text-neutral-900">Timeless design</strong> — Our silhouettes transcend seasons so you can wear them for years.</li>
        </ul>
      </div>
    </div>
  );
}
