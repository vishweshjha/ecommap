import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { searchProducts } from "@/lib/api/search";
import DebouncedSearchInput from "@/components/molecules/DebouncedSearchInput";
import HighlightText from "@/components/molecules/HighlightText";
import { formatPrice } from "@/lib/utils/format";
import { Product } from "@/lib/types/product";

interface PageProps {
  searchParams: Promise<{ q?: string }>;
}

export const metadata: Metadata = {
  title: "Search",
  description: "Search results",
  robots: "noindex, nofollow",
};

export default async function SearchPage({ searchParams }: PageProps) {
  const { q = "" } = await searchParams;
  const query = typeof q === "string" ? q : "";
  const { products } = await searchProducts(query);

  return (
    <div className="container py-8">
      <div className="max-w-3xl mx-auto">
        <h1
          className="text-3xl md:text-4xl font-sans font-semibold text-neutral-900 mb-6"
        >
          Search
        </h1>

        <DebouncedSearchInput
          initialQuery={query}
          placeholder="Search products..."
          className="mb-10"
        />

        {!query.trim() ? (
          <SearchEmptyQuery />
        ) : products.length === 0 ? (
          <SearchEmptyResults query={query} />
        ) : (
          <SearchResultsList products={products} query={query} />
        )}
      </div>
    </div>
  );
}

function SearchEmptyQuery() {
  return (
    <div className="text-center py-16 border border-dashed border-neutral-200 rounded-lg bg-neutral-50/50">
      <p className="text-neutral-600 mb-2">Enter a search term above.</p>
      <p className="text-sm text-neutral-500">
        Try product name, description, or category.
      </p>
    </div>
  );
}

function SearchEmptyResults({ query }: { query: string }) {
  return (
    <div className="text-center py-16 border border-dashed border-neutral-200 rounded-lg bg-neutral-50/50">
      <p className="text-neutral-600 mb-2">No results for &ldquo;{query}&rdquo;</p>
      <p className="text-sm text-neutral-500 mb-6">
        Try different keywords or browse our collections.
      </p>
      <Link
        href="/products/women"
        className="inline-flex items-center justify-center px-6 py-3 bg-neutral-900 text-white text-sm font-medium tracking-widest uppercase hover:bg-neutral-800 transition-colors rounded-lg"
      >
        Browse Products
      </Link>
    </div>
  );
}

function SearchResultsList({ products, query }: { products: Product[]; query: string }) {
  return (
    <section aria-label="Search results">
      <p className="text-sm text-neutral-500 mb-6">
        {products.length} {products.length === 1 ? "result" : "results"}
      </p>
      <ul className="space-y-6">
        {products.map((product) => (
          <li key={product.id}>
            <SearchResultCard product={product} query={query} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function SearchResultCard({ product, query }: { product: Product; query: string }) {
  const displayPrice = product.salePrice ?? product.price;

  return (
    <Link
      href={`/products/${product.category}/${product.slug}`}
      className="flex gap-6 p-4 rounded-lg border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50/50 transition-colors group"
    >
      <div className="relative w-24 h-32 shrink-0 overflow-hidden bg-neutral-100 rounded">
        <Image
          src={product.images[0]}
          alt=""
          fill
          sizes="96px"
          className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="min-w-0 flex-1">
        <h2 className="font-medium text-neutral-900 mb-1">
          <HighlightText text={product.name} query={query} />
        </h2>
        <p className="text-sm text-neutral-600 line-clamp-2 mb-2">
          <HighlightText text={product.description} query={query} />
        </p>
        <p className="text-xs text-neutral-500 uppercase tracking-wide mb-1">
          <HighlightText text={product.category} query={query} />
        </p>
        <p className="font-medium text-neutral-900">{formatPrice(displayPrice)}</p>
      </div>
    </Link>
  );
}
