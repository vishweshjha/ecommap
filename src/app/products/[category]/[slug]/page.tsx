import { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/molecules/Breadcrumb";
import ProductGallery from "@/components/molecules/ProductGallery";
import AddToCart from "@/components/molecules/AddToCart";
import Badge from "@/components/atoms/Badge";
import { getProductBySlug } from "@/lib/api/products";
import { getCategoryBySlug } from "@/lib/api/categories";
import { generateSEO, generateProductSchema } from "@/lib/utils/seo";

interface PageProps {
  params: Promise<{ category: string; slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { category, slug } = await params;
  const product = await getProductBySlug(category, slug);
  if (!product) return { title: "Product Not Found" };
  const description =
    product.description.slice(0, 160) +
    (product.description.length > 160 ? "…" : "");
  return generateSEO({
    title: product.name,
    description,
    canonical: `/products/${category}/${slug}`,
    ogImage: product.images[0],
  });
}

export default async function ProductPage({ params }: PageProps) {
  const { category, slug } = await params;
  const product = await getProductBySlug(category, slug);
  if (!product) notFound();
  const categoryData = await getCategoryBySlug(category);

  const jsonLd = generateProductSchema({
    name: product.name,
    description: product.description,
    price: product.salePrice ?? product.price,
    image: product.images[0],
    rating: product.rating,
    reviewCount: product.reviewCount,
    inStock: product.inStock,
  });

  return (
    <div className="container py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products/women" },
          ...(categoryData
            ? [{ label: categoryData.name, href: `/products/${category}` }]
            : []),
          { label: product.name },
        ]}
        className="mb-8"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Gallery (client: zoom + thumbnails) */}
        <ProductGallery
          images={product.images}
          alt={product.name}
          badge={
            product.badge ? (
              <div className="absolute top-4 left-4 z-10">
                <Badge type={product.badge} />
              </div>
            ) : undefined
          }
          outOfStock={!product.inStock}
        />

        {/* Info */}
        <div>
          <p className="text-xs text-neutral-500 uppercase tracking-widest mb-2">
            {categoryData?.name ?? product.category}
          </p>
          <h1
            className="text-3xl md:text-4xl font-semibold text-neutral-900 mb-4"
            style={{
              fontFamily: "var(--font-montserrat), ui-sans-serif, sans-serif",
            }}
          >
            {product.name}
          </h1>
          {product.rating != null && product.reviewCount != null && (
            <div className="flex items-center gap-2 mb-6">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg
                    key={i}
                    className={`w-4 h-4 ${
                      i <= Math.floor(product.rating!)
                        ? "text-neutral-900"
                        : "text-neutral-300"
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm text-neutral-600">
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>
          )}
          <p className="text-neutral-600 leading-relaxed mb-8">
            {product.description}
          </p>

          {/* Price, discount, tax, variants, stock, Add to Cart (client) */}
          <AddToCart product={product} />
        </div>
      </div>
    </div>
  );
}
