"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/lib/store/cart-store";
import { formatPrice } from "@/lib/utils/format";
import { ShoppingBag } from "lucide-react";

const FREE_SHIPPING_ABOVE = 250;

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce(
    (sum, i) => sum + (i.salePrice ?? i.price) * i.quantity,
    0
  );
  const shippingLabel =
    subtotal >= FREE_SHIPPING_ABOVE
      ? "Free (over $250)"
      : "Calculated at checkout";
  const taxLabel = "Calculated at checkout";

  if (items.length === 0) {
    return (
      <div className="container py-8 lg:py-12">
        <h1
          className="text-3xl md:text-4xl font-sans font-semibold text-neutral-900 mb-8"
        >
          Shopping Cart
        </h1>
        <EmptyCartState />
      </div>
    );
  }

  return (
    <div className="container py-8 lg:py-12">
      <h1
        className="text-3xl md:text-4xl font-sans font-semibold text-neutral-900 mb-8"
      >
        Shopping Cart
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Line items */}
        <div className="lg:col-span-2 space-y-6">
          {items.map((item) => {
            const price = item.salePrice ?? item.price;
            const lineTotal = price * item.quantity;
            return (
              <article
                key={`${item.productId}-${item.size ?? ""}-${item.color ?? ""}`}
                className="flex gap-6 py-6 border-b border-neutral-200 last:border-0"
              >
                <Link
                  href={`/products/${item.category}/${item.slug}`}
                  className="relative w-28 h-36 shrink-0 overflow-hidden bg-neutral-100 rounded"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="112px"
                    className="object-cover object-center"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/products/${item.category}/${item.slug}`}
                    className="font-medium text-neutral-900 hover:text-neutral-600 transition-colors"
                  >
                    {item.name}
                  </Link>
                  {(item.size || item.color) && (
                    <p className="text-sm text-neutral-500 mt-1">
                      {[item.size, item.color].filter(Boolean).join(" / ")}
                    </p>
                  )}
                  <p className="text-sm font-medium text-neutral-900 mt-2">
                    {formatPrice(price)}
                  </p>
                  <div className="flex items-center gap-4 mt-4">
                    <div className="flex items-center border border-neutral-300 rounded">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.quantity - 1,
                            item.size,
                            item.color
                          )
                        }
                        className="w-8 h-8 flex items-center justify-center text-neutral-600 hover:bg-neutral-100 rounded-l transition-colors"
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="w-8 text-center text-sm font-medium">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.quantity + 1,
                            item.size,
                            item.color
                          )
                        }
                        className="w-8 h-8 flex items-center justify-center text-neutral-600 hover:bg-neutral-100 rounded-r transition-colors"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        removeItem(item.productId, item.size, item.color)
                      }
                      className="text-sm text-neutral-500 hover:text-neutral-900 underline transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-medium text-neutral-900">
                    {formatPrice(lineTotal)}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Price breakdown + CTA */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 p-6 border border-neutral-200 bg-neutral-50 rounded-lg">
            <h2 className="text-lg font-semibold text-neutral-900 mb-4">
              Order Summary
            </h2>
            <PriceBreakdown
              subtotal={subtotal}
              itemCount={itemCount}
              shippingLabel={shippingLabel}
              taxLabel={taxLabel}
            />
            <Link
              href="/checkout"
              className="mt-6 block w-full text-center px-6 py-3.5 bg-neutral-900 text-white text-sm font-medium tracking-widest uppercase hover:bg-neutral-800 transition-colors rounded"
            >
              Proceed to Checkout
            </Link>
            <Link
              href="/products/women"
              className="mt-3 block w-full text-center text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function EmptyCartState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 border border-dashed border-neutral-200 rounded-xl bg-neutral-50/80 text-center max-w-md mx-auto">
      <div className="w-16 h-16 rounded-full bg-neutral-200 flex items-center justify-center mb-6">
        <ShoppingBag className="w-8 h-8 text-neutral-500" />
      </div>
      <h2 className="text-xl font-semibold text-neutral-900 mb-2">
        Your cart is empty
      </h2>
      <p className="text-neutral-600 text-sm mb-8">
        Looks like you haven&apos;t added anything yet. Start shopping to fill your cart.
      </p>
      <Link
        href="/products/women"
        className="inline-flex items-center justify-center px-8 py-3.5 bg-neutral-900 text-white text-xs font-medium tracking-[0.2em] uppercase hover:bg-neutral-800 transition-colors rounded"
      >
        Continue Shopping
      </Link>
    </div>
  );
}

function PriceBreakdown({
  subtotal,
  itemCount,
  shippingLabel,
  taxLabel,
}: {
  subtotal: number;
  itemCount: number;
  shippingLabel: string;
  taxLabel: string;
}) {
  return (
    <dl className="space-y-3 text-sm">
      <div className="flex justify-between text-neutral-600">
        <dt>Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})</dt>
        <dd>{formatPrice(subtotal)}</dd>
      </div>
      <div className="flex justify-between text-neutral-600">
        <dt>Shipping</dt>
        <dd>{shippingLabel}</dd>
      </div>
      <div className="flex justify-between text-neutral-600">
        <dt>Tax</dt>
        <dd>{taxLabel}</dd>
      </div>
      <div className="border-t border-neutral-200 pt-3 mt-3 flex justify-between font-semibold text-neutral-900">
        <dt>Total</dt>
        <dd>{formatPrice(subtotal)}</dd>
      </div>
      <p className="text-xs text-neutral-500 mt-1">
        Shipping and tax will be calculated at checkout.
      </p>
    </dl>
  );
}
