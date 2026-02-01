"use client";

import { useState, useTransition } from "react";
import { useCartStore } from "@/lib/store/cart-store";
import { Product } from "@/lib/types/product";
import { formatPrice } from "@/lib/utils/format";
import { calculateDiscount } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";
import { addToCartAction } from "@/app/products/[category]/[slug]/actions";

interface AddToCartProps {
  product: Product;
  className?: string;
}

export default function AddToCart({ product, className }: AddToCartProps) {
  const addItem = useCartStore((s) => s.addItem);
  const [isPending, startTransition] = useTransition();
  const [size, setSize] = useState<string>(product.sizes?.[0] ?? "");
  const [color, setColor] = useState<string>(product.colors?.[0] ?? "");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const displayPrice = product.salePrice ?? product.price;
  const hasDiscount =
    product.salePrice != null && product.salePrice < product.price;
  const discountPercent = hasDiscount
    ? calculateDiscount(product.price, product.salePrice!)
    : 0;

  const handleAddToCart = () => {
    if (!product.inStock) return;
    setError(null);

    const payload = {
      productId: product.id,
      slug: product.slug,
      category: product.category,
      name: product.name,
      price: product.price,
      salePrice: product.salePrice,
      image: product.images[0],
      quantity,
      size: product.sizes?.length ? size : undefined,
      color: product.colors?.length ? color : undefined,
    };

    // Optimistic: update UI and context immediately
    addItem(payload);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);

    startTransition(async () => {
      const result = await addToCartAction(payload);
      if (!result.success) {
        setError(result.error);
        // Optional: rollback by removing last added item
        // removeItem(product.id, size, color);
      }
    });
  };

  return (
    <div className={cn("space-y-6", className)}>
      {/* Price & discount */}
      <div className="flex flex-wrap items-baseline gap-3">
        <span className="text-2xl font-semibold text-neutral-900">
          {formatPrice(displayPrice)}
        </span>
        {hasDiscount && (
          <>
            <span className="text-lg text-neutral-500 line-through">
              {formatPrice(product.price)}
            </span>
            <span className="text-sm font-medium text-neutral-700 bg-neutral-200 px-2 py-0.5 rounded">
              {discountPercent}% off
            </span>
          </>
        )}
      </div>
      <p className="text-sm text-neutral-500">
        Tax calculated at checkout. Shipping calculated at checkout.
      </p>

      {/* Variants: size */}
      {product.sizes && product.sizes.length > 0 && (
        <div>
          <label className="block text-xs font-medium text-neutral-700 tracking-widest uppercase mb-2">
            Size
          </label>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                className={cn(
                  "min-w-[2.5rem] px-3 py-2 border text-sm font-medium transition-colors",
                  size === s
                    ? "border-neutral-900 bg-neutral-900 text-white"
                    : "border-neutral-300 bg-white text-neutral-900 hover:border-neutral-400"
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Variants: color */}
      {product.colors && product.colors.length > 0 && (
        <div>
          <label className="block text-xs font-medium text-neutral-700 tracking-widest uppercase mb-2">
            Color
          </label>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                className={cn(
                  "min-w-[2.5rem] px-3 py-2 border text-sm font-medium transition-colors",
                  color === c
                    ? "border-neutral-900 bg-neutral-900 text-white"
                    : "border-neutral-300 bg-white text-neutral-900 hover:border-neutral-400"
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Stock */}
      <div className="flex items-center gap-2 text-sm">
        {product.inStock ? (
          <span className="text-neutral-600">In stock</span>
        ) : (
          <span className="text-neutral-500 font-medium">Out of stock</span>
        )}
      </div>

      {/* Quantity + Add to cart */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center border border-neutral-300 rounded">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="w-10 h-10 flex items-center justify-center text-neutral-600 hover:bg-neutral-100 transition-colors rounded-l"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span
            className="w-12 text-center text-sm font-medium"
            aria-live="polite"
          >
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            className="w-10 h-10 flex items-center justify-center text-neutral-600 hover:bg-neutral-100 transition-colors rounded-r"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={!product.inStock || isPending}
          className={cn(
            "flex-1 min-w-[200px] px-8 py-3.5 text-xs font-medium tracking-[0.2em] uppercase transition-colors rounded",
            product.inStock
              ? "bg-neutral-900 text-white hover:bg-neutral-800 disabled:opacity-70"
              : "bg-neutral-200 text-neutral-500 cursor-not-allowed"
          )}
        >
          {!product.inStock
            ? "Out of Stock"
            : added
              ? "Added to Cart"
              : isPending && !added
                ? "Adding…"
                : "Add to Cart"}
        </button>
      </div>
      {error && (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
