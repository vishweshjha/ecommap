import { Product, ProductsResponse } from "@/lib/types/product";
import { ProductFilters } from "@/lib/types/filters";
import productsData from "@/data/products.json";

/**
 * Get featured products for home page
 * In production, this would call the real API
 */
export async function getFeaturedProducts(): Promise<Product[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 100));
  
  // Return products with "new" or "bestseller" badge
  return productsData.filter(
    (p) => p.badge === "new" || p.badge === "bestseller"
  ) as Product[];
}

/**
 * Get best selling products. Returns at least `limit` products: bestsellers first,
 * then fills with other products (e.g. new/sale) if there are fewer bestsellers.
 */
export async function getBestSellers(limit: number = 5): Promise<Product[]> {
  await new Promise((resolve) => setTimeout(resolve, 100));

  const bestsellers = productsData.filter(
    (p) => p.badge === "bestseller"
  ) as Product[];
  if (bestsellers.length >= limit) {
    return bestsellers.slice(0, limit);
  }

  const ids = new Set(bestsellers.map((p) => p.id));
  const rest = (productsData as Product[]).filter((p) => !ids.has(p.id));
  return [...bestsellers, ...rest.slice(0, limit - bestsellers.length)];
}

/**
 * Get products by category with filters
 */
export async function getProductsByCategory(
  category: string,
  filters: ProductFilters = {}
): Promise<ProductsResponse> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  
  const {
    minPrice,
    maxPrice,
    rating,
    inStock,
    sort = "popularity",
    page = 1,
    pageSize = 12,
  } = filters;

  // Filter products
  let filtered = productsData.filter((p) => p.category === category) as Product[];

  // Apply price filter
  if (minPrice !== undefined) {
    filtered = filtered.filter((p) => {
      const price = p.salePrice || p.price;
      return price >= minPrice;
    });
  }

  if (maxPrice !== undefined) {
    filtered = filtered.filter((p) => {
      const price = p.salePrice || p.price;
      return price <= maxPrice;
    });
  }

  // Apply rating filter
  if (rating !== undefined) {
    filtered = filtered.filter((p) => (p.rating || 0) >= rating);
  }

  // Apply stock filter
  if (inStock !== undefined) {
    filtered = filtered.filter((p) => p.inStock === inStock);
  }

  // Sort products
  switch (sort) {
    case "price-asc":
      filtered.sort((a, b) => {
        const priceA = a.salePrice || a.price;
        const priceB = b.salePrice || b.price;
        return priceA - priceB;
      });
      break;
    case "price-desc":
      filtered.sort((a, b) => {
        const priceA = a.salePrice || a.price;
        const priceB = b.salePrice || b.price;
        return priceB - priceA;
      });
      break;
    case "rating":
      filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      break;
    case "newest":
      // In real app, would sort by createdAt
      filtered.reverse();
      break;
    case "popularity":
    default:
      filtered.sort((a, b) => (b.reviewCount || 0) - (a.reviewCount || 0));
      break;
  }

  // Pagination
  const total = filtered.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const products = filtered.slice(start, end);

  return {
    products,
    total,
    page,
    pageSize,
    totalPages,
  };
}

/**
 * Get single product by slug
 */
export async function getProductBySlug(
  category: string,
  slug: string
): Promise<Product | null> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  
  const product = productsData.find(
    (p) => p.category === category && p.slug === slug
  );

  return (product as Product) || null;
}
