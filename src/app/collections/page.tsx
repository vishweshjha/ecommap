import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getFeaturedCategories } from "@/lib/api/categories";
import { generateSEO } from "@/lib/utils/seo";

export const metadata: Metadata = generateSEO({
  title: "Collections",
  description: "Explore our curated collections.",
  canonical: "/collections",
});

const fallbackCollections = [
  { name: "Loungewear", slug: "loungewear", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80" },
  { name: "Essentials", slug: "essentials", image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80" },
  { name: "Denim", slug: "denim", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80" },
  { name: "Women", slug: "women", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80" },
  { name: "Men", slug: "men", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80" },
];

export default async function CollectionsPage() {
  let collections = fallbackCollections;
  try {
    const cats = await getFeaturedCategories();
    if (cats.length > 0) {
      collections = cats.map((c) => ({ name: c.name, slug: c.slug, image: c.image }));
    }
  } catch {
    // use fallback
  }

  return (
    <div className="container py-8 lg:py-12">
      <h1 className="text-3xl md:text-4xl font-sans font-semibold text-neutral-900 mb-2">
        Collections
      </h1>
      <p className="text-neutral-600 mb-10 max-w-xl">
        Explore our curated collections of timeless pieces.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {collections.map((col) => (
          <Link
            key={col.slug}
            href={`/products/${col.slug}`}
            className="group relative aspect-[4/5] overflow-hidden rounded-lg bg-neutral-100"
          >
            <Image
              src={col.image}
              alt={col.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <span className="text-2xl font-sans font-semibold text-white"
              >
                {col.name}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
