"use client";

import { useEffect } from "react";
import { useCartStore } from "@/lib/store/cart-store";

/**
 * On mount, sync cart from backend when user is logged in.
 * Renders nothing.
 */
export default function CartSyncProvider() {
  const syncWithBackend = useCartStore((s) => s.syncWithBackend);

  useEffect(() => {
    syncWithBackend();
  }, [syncWithBackend]);

  return null;
}
