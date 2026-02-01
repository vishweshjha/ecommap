import { Metadata } from "next";
import Image from "next/image";
import { generateSEO } from "@/lib/utils/seo";

export const metadata: Metadata = generateSEO({
  title: "Lookbook",
  description: "Autumn/Winter 2024 lookbook — Quiet luxury redefined.",
  canonical: "/lookbook",
});

const lookbookImages = [
  { src: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80", alt: "Look 1" },
  { src: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80", alt: "Look 2" },
  { src: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80", alt: "Look 3" },
  { src: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80", alt: "Look 4" },
  { src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80", alt: "Look 5" },
  { src: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80", alt: "Look 6" },
];

export default function LookbookPage() {
  return (
    <div className="container py-8 lg:py-12">
      <h1
        className="text-3xl md:text-4xl font-sans font-semibold text-neutral-900 mb-2"
      >
        Lookbook
      </h1>
      <p className="text-neutral-600 mb-10 max-w-xl">
        Autumn/Winter 2024 — Timeless silhouettes crafted with meticulous attention to detail.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {lookbookImages.map((img, i) => (
          <div
            key={i}
            className="relative aspect-[3/4] overflow-hidden rounded-lg bg-neutral-100"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover object-center"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
