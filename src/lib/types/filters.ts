export type SortOption =
  | "price-asc"
  | "price-desc"
  | "popularity"
  | "newest"
  | "rating";

export interface ProductFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  inStock?: boolean;
  sort?: SortOption;
  page?: number;
  pageSize?: number;
}

export interface FilterOption {
  label: string;
  value: string;
  count?: number;
}

export interface PriceRange {
  min: number;
  max: number;
}
