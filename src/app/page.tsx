import { Metadata } from "next";
import HeroBanner from "@/components/organisms/HeroBanner";
import CategoryShowcase from "@/components/organisms/CategoryShowcase";
import NewsletterSection from "@/components/organisms/NewsletterSection";
import FeatureIcons from "@/components/organisms/FeatureIcons";
import HomeProductCard from "@/components/molecules/HomeProductCard";
import Link from "@/components/atoms/Link";
import { getBestSellers } from "@/lib/api/products";
import { generateSEO } from "@/lib/utils/seo";

export const metadata: Metadata = generateSEO({
  title: "Home",
  description:
    "Discover quiet luxury redefined. Timeless silhouettes crafted with meticulous attention to detail. Shop Nam's Ropa.",
  canonical: "/",
});

export default async function HomePage() {
  debugger;
  const bestSellers = await getBestSellers();
  console.log(bestSellers);

  return (
    <>
      {/* Hero */}
      <HeroBanner
        title="Quiet Luxury Redefined."
        description="Discover our Autumn/Winter 2024 collection. Timeless silhouettes crafted with meticulous attention to detail."
        ctaPrimaryText="SHOP COLLECTION"
        ctaPrimaryHref="/products/women"
        ctaSecondaryText="LOOKBOOK"
        ctaSecondaryHref="/lookbook"
        backgroundImage="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&q=80"
      />

      {/* Best Sellers */}
      <section className="section-spacing bg-white">
        <div className="container">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div className="text-center sm:text-left">
              <p className="text-xs font-medium text-neutral-500 tracking-widest uppercase mb-2">
                CURATED FAVORITES
              </p>
              <h2 className="text-3xl md:text-4xl font-sans font-semibold text-neutral-900">
                Best Sellers
              </h2>
            </div>
            <div className="text-center sm:text-right">
              <Link
                href="/products/women"
                className="text-xs font-medium text-neutral-500 tracking-widest uppercase underline hover:no-underline transition-all"
              >
                SEE ALL PRODUCTS
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 lg:gap-8">
            {bestSellers.map((product) => (
              <HomeProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Category Showcase: 2x3 grid */}
      <CategoryShowcase />

      {/* Newsletter: two-column form + image */}
      <NewsletterSection />

      {/* Feature icons */}
      <FeatureIcons />
    </>
  );
}
