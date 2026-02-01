import { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/molecules/Breadcrumb";
import CategorySortSelect from "@/components/molecules/CategorySortSelect";
import ProductGrid from "@/components/organisms/ProductGrid";
import FilterSidebar from "@/components/organisms/FilterSidebar";
import Heading from "@/components/atoms/Heading";
import Text from "@/components/atoms/Text";
import Link from "next/link";
import { getProductsByCategory } from "@/lib/api/products";
import { getCategoryBySlug } from "@/lib/api/categories";
import { ProductFilters, SortOption } from "@/lib/types/filters";
import { generateSEO } from "@/lib/utils/seo";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PageProps {
  params: Promise<{ category: string }>;
  searchParams: Promise<{
    page?: string;
    sort?: SortOption;
    minPrice?: string;
    maxPrice?: string;
    rating?: string;
    inStock?: string;
  }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = await getCategoryBySlug(categorySlug);

  if (!category) {
    return {
      title: "Category Not Found",
    };
  }

  return generateSEO({
    title: category.name,
    description: category.description,
    canonical: `/products/${categorySlug}`,
  });
}

export default async function CategoryPage({
  params,
  searchParams,
}: PageProps) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;
  const category = await getCategoryBySlug(resolvedParams.category);

  if (!category) {
    notFound();
  }

  // Parse filters from URL
  const filters: ProductFilters = {
    page: resolvedSearchParams.page ? parseInt(resolvedSearchParams.page) : 1,
    sort: resolvedSearchParams.sort || "popularity",
    minPrice: resolvedSearchParams.minPrice ? parseFloat(resolvedSearchParams.minPrice) : undefined,
    maxPrice: resolvedSearchParams.maxPrice ? parseFloat(resolvedSearchParams.maxPrice) : undefined,
    rating: resolvedSearchParams.rating ? parseFloat(resolvedSearchParams.rating) : undefined,
    inStock: resolvedSearchParams.inStock === "true" ? true : undefined,
  };

  // Fetch products
  const { products, total, page, totalPages } = await getProductsByCategory(
    resolvedParams.category,
    filters
  );

  const handlePageChange = (newPage: number) => {
    const p = new URLSearchParams(resolvedSearchParams as Record<string, string>);
    p.set("page", String(newPage));
    return `?${p.toString()}`;
  };

  return (
    <div className="container py-8">
      {/* Breadcrumb */}
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products/women" },
          { label: category.name },
        ]}
        className="mb-8"
      />

      {/* Header */}
      <div className="mb-8">
        <Heading as="h1" className="text-4xl mb-3">
          {category.name}
        </Heading>
        <Text size="lg" muted>
          {category.description}
        </Text>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-neutral-200">
        <Text muted>
          {total} {total === 1 ? "product" : "products"}
        </Text>

        <CategorySortSelect
          currentSort={filters.sort ?? "popularity"}
          searchParams={resolvedSearchParams as Record<string, string | undefined>}
        />
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <FilterSidebar currentFilters={filters} className="lg:col-span-1" />

        {/* Products Grid */}
        <div className="lg:col-span-3">
          {products.length > 0 ? (
            <>
              <ProductGrid products={products} />

              {/* Pagination */}
              {totalPages > 1 && (
                <nav
                  aria-label="Pagination"
                  className="flex items-center justify-center gap-2 mt-12"
                >
                  <a
                    href={page > 1 ? handlePageChange(page - 1) : "#"}
                    className={`p-2 rounded-lg transition-colors ${
                      page > 1
                        ? "hover:bg-neutral-100 text-neutral-900"
                        : "text-neutral-400 pointer-events-none"
                    }`}
                    aria-label="Previous page"
                    aria-disabled={page <= 1}
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </a>

                  {[...Array(totalPages)].map((_, i) => {
                    const pageNum = i + 1;
                    const isCurrentPage = pageNum === page;

                    return (
                      <a
                        key={pageNum}
                        href={handlePageChange(pageNum)}
                        className={`min-w-[40px] h-10 flex items-center justify-center rounded-lg font-medium transition-colors ${
                          isCurrentPage
                            ? "bg-neutral-900 text-white"
                            : "hover:bg-neutral-100 text-neutral-900"
                        }`}
                        aria-label={`Page ${pageNum}`}
                        aria-current={isCurrentPage ? "page" : undefined}
                      >
                        {pageNum}
                      </a>
                    );
                  })}

                  <a
                    href={page < totalPages ? handlePageChange(page + 1) : "#"}
                    className={`p-2 rounded-lg transition-colors ${
                      page < totalPages
                        ? "hover:bg-neutral-100 text-neutral-900"
                        : "text-neutral-400 pointer-events-none"
                    }`}
                    aria-label="Next page"
                    aria-disabled={page >= totalPages}
                  >
                    <ChevronRight className="w-5 h-5" />
                  </a>
                </nav>
              )}
            </>
          ) : (
            <div className="text-center py-16">
              <Text size="lg" muted>
                No products found matching your filters.
              </Text>
              <Link
                href={`/products/${resolvedParams.category}`}
                className="mt-4 inline-block text-neutral-900 hover:text-neutral-600 font-medium transition-colors"
              >
                Clear all filters
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
