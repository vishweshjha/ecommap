"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { ProductFilters, SortOption } from "@/lib/types/filters";
import { cn } from "@/lib/utils/cn";
import { useState } from "react";

interface FilterSidebarProps {
  currentFilters: ProductFilters;
  className?: string;
}

export default function FilterSidebar({
  currentFilters,
  className,
}: FilterSidebarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [mobileOpen, setMobileOpen] = useState(false);

  const updateFilters = (updates: Partial<ProductFilters>) => {
    const params = new URLSearchParams(searchParams.toString());

    // Update or remove parameters
    Object.entries(updates).forEach(([key, value]) => {
      if (value === undefined || value === null || value === "") {
        params.delete(key);
      } else {
        params.set(key, String(value));
      }
    });

    // Reset to page 1 when filters change
    if (!("page" in updates)) {
      params.set("page", "1");
    }

    router.push(`${pathname}?${params.toString()}`);
  };

  const clearFilters = () => {
    router.push(pathname);
  };

  const hasActiveFilters =
    currentFilters.minPrice ||
    currentFilters.maxPrice ||
    currentFilters.rating ||
    currentFilters.inStock !== undefined;

  const FilterContent = () => (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-lg">Filters</h3>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-primary hover:text-primary-700 transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Price Range */}
      <div>
        <h4 className="font-medium mb-4">Price Range</h4>
        <div className="space-y-3">
          <div>
            <label htmlFor="minPrice" className="text-sm text-neutral-600 mb-1 block">
              Min Price ($)
            </label>
            <input
              id="minPrice"
              type="number"
              min="0"
              value={currentFilters.minPrice || ""}
              onChange={(e) =>
                updateFilters({
                  minPrice: e.target.value ? Number(e.target.value) : undefined,
                })
              }
              className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="0"
            />
          </div>
          <div>
            <label htmlFor="maxPrice" className="text-sm text-neutral-600 mb-1 block">
              Max Price ($)
            </label>
            <input
              id="maxPrice"
              type="number"
              min="0"
              value={currentFilters.maxPrice || ""}
              onChange={(e) =>
                updateFilters({
                  maxPrice: e.target.value ? Number(e.target.value) : undefined,
                })
              }
              className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="1000"
            />
          </div>
        </div>
      </div>

      {/* Rating */}
      <div>
        <h4 className="font-medium mb-4">Minimum Rating</h4>
        <div className="space-y-2">
          {[4, 3, 2, 1].map((rating) => (
            <label
              key={rating}
              className="flex items-center gap-2 cursor-pointer"
            >
              <input
                type="radio"
                name="rating"
                checked={currentFilters.rating === rating}
                onChange={() => updateFilters({ rating })}
                className="w-4 h-4 text-primary focus:ring-primary"
              />
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={cn(
                      "w-4 h-4",
                      i < rating
                        ? "text-yellow-400 fill-current"
                        : "text-neutral-300"
                    )}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="text-sm text-neutral-600 ml-1">& up</span>
              </div>
            </label>
          ))}
          {currentFilters.rating && (
            <button
              onClick={() => updateFilters({ rating: undefined })}
              className="text-sm text-primary hover:text-primary-700 transition-colors"
            >
              Clear rating filter
            </button>
          )}
        </div>
      </div>

      {/* Availability */}
      <div>
        <h4 className="font-medium mb-4">Availability</h4>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={currentFilters.inStock === true}
            onChange={(e) =>
              updateFilters({ inStock: e.target.checked ? true : undefined })
            }
            className="w-4 h-4 text-primary rounded focus:ring-primary"
          />
          <span className="text-sm">In Stock Only</span>
        </label>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Filter Button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed bottom-6 right-6 z-40 flex items-center gap-2 px-6 py-3 bg-neutral-900 text-white rounded-full shadow-strong hover:bg-neutral-800 transition-colors"
      >
        <SlidersHorizontal className="w-5 h-5" />
        <span className="font-medium">Filters</span>
      </button>

      {/* Desktop Sidebar */}
      <aside className={cn("hidden lg:block", className)}>
        <FilterContent />
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-50 lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="fixed inset-y-0 right-0 w-full max-w-sm bg-white z-50 lg:hidden overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Filters</h2>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
                  aria-label="Close filters"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <FilterContent />
            </div>
          </aside>
        </>
      )}
    </>
  );
}
