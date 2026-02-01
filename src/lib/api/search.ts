import { unstable_noStore } from "next/cache";
import { Product } from "@/lib/types/product";
import productsData from "@/data/products.json";

export interface SearchResult {
  products: Product[];
}

/**
 * Search products by query. Cache disabled for fresh results.
 * Matches name, description, and category (fast in-memory filter).
 */
export async function searchProducts(query: string): Promise<SearchResult> {
  unstable_noStore();

  const q = query.trim().toLowerCase();
  if (!q) {
    return { products: [] };
  }

  const products = (productsData as Product[]).filter((p) => {
    const name = p.name.toLowerCase();
    const description = p.description.toLowerCase();
    const category = p.category.toLowerCase();
    return name.includes(q) || description.includes(q) || category.includes(q);
  });

  return { products };
}
