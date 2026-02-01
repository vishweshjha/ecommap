"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const DEFAULT_DEBOUNCE_MS = 300;

export interface DebouncedSearchInputProps {
  initialQuery?: string;
  placeholder?: string;
  debounceMs?: number;
  className?: string;
}

export default function DebouncedSearchInput({
  initialQuery = "",
  placeholder = "Search products...",
  debounceMs = DEFAULT_DEBOUNCE_MS,
  className,
}: DebouncedSearchInputProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [value, setValue] = useState(initialQuery);

  // Sync from URL when initialQuery changes (e.g. navigation)
  useEffect(() => {
    setValue(initialQuery);
  }, [initialQuery]);

  const applyQuery = useCallback(
    (q: string) => {
      const trimmed = q.trim();
      const params = new URLSearchParams();
      if (trimmed) params.set("q", trimmed);
      const search = params.toString();
      router.push(search ? `${pathname}?${search}` : pathname);
    },
    [router, pathname]
  );

  useEffect(() => {
    if (value === initialQuery) return;
    const timer = setTimeout(() => applyQuery(value), debounceMs);
    return () => clearTimeout(timer);
  }, [value, debounceMs, applyQuery, initialQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    applyQuery(value);
  };

  return (
    <form onSubmit={handleSubmit} className={cn("relative w-full max-w-xl", className)}>
      <label htmlFor="search-results-input" className="sr-only">
        Search
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <Search className="w-5 h-5 text-neutral-400" aria-hidden="true" />
        </div>
        <input
          id="search-results-input"
          type="search"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          autoFocus
          className={cn(
            "block w-full pl-10 pr-4 py-3 border border-neutral-300 rounded-lg",
            "bg-white text-neutral-900 placeholder:text-neutral-400",
            "focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent",
            "transition-all duration-200"
          )}
        />
      </div>
    </form>
  );
}
