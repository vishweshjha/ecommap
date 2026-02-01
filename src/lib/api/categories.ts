import { Category } from "@/lib/types/product";
import categoriesData from "@/data/categories.json";

/**
 * Get featured categories for home page
 */
export async function getFeaturedCategories(): Promise<Category[]> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  return categoriesData as Category[];
}

/**
 * Get all categories
 */
export async function getAllCategories(): Promise<Category[]> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  return categoriesData as Category[];
}

/**
 * Get category by slug
 */
export async function getCategoryBySlug(
  slug: string
): Promise<Category | null> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  
  const category = categoriesData.find((c) => c.slug === slug);
  return (category as Category) || null;
}
