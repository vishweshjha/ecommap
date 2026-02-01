"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItem } from "@/lib/types/cart";
import { getCartFromBackend, syncCartToBackend } from "@/lib/api/cart";

const STORAGE_KEY = "nams-ropa-cart";

/** Placeholder: in a real app, read from auth context/cookie */
function isLoggedIn(): boolean {
  if (typeof window === "undefined") return false;
  // e.g. return document.cookie.includes('session=');
  return false;
}

interface CartStore {
  items: CartItem[];
  _hydrated: boolean;
  setHydrated: () => void;

  itemCount: () => number;
  subtotal: () => number;

  addItem: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void;
  removeItem: (productId: string, size?: string, color?: string) => void;
  updateQuantity: (
    productId: string,
    quantity: number,
    size?: string,
    color?: string
  ) => void;
  clearCart: () => void;
  setItems: (items: CartItem[]) => void;

  syncWithBackend: () => Promise<void>;
}

function computeItemCount(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.quantity, 0);
}

function computeSubtotal(items: CartItem[]): number {
  return items.reduce(
    (sum, i) => sum + (i.salePrice ?? i.price) * i.quantity,
    0
  );
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      _hydrated: false,
      setHydrated: () => set({ _hydrated: true }),

      itemCount: () => computeItemCount(get().items),
      subtotal: () => computeSubtotal(get().items),

      addItem: (input) => {
        const qty = input.quantity ?? 1;
        set((state) => {
          const existing = state.items.find(
            (i) =>
              i.productId === input.productId &&
              (i.size ?? "") === (input.size ?? "") &&
              (i.color ?? "") === (input.color ?? "")
          );
          let next: CartItem[];
          if (existing) {
            next = state.items.map((i) =>
              i.productId === input.productId &&
              i.size === input.size &&
              i.color === input.color
                ? { ...i, quantity: i.quantity + qty }
                : i
            );
          } else {
            next = [...state.items, { ...input, quantity: qty }];
          }
          if (isLoggedIn()) syncCartToBackend(next).catch(() => {});
          return { items: next };
        });
      },

      removeItem: (productId, size, color) => {
        set((state) => {
          const next = state.items.filter(
            (i) =>
              !(
                i.productId === productId &&
                (i.size ?? "") === (size ?? "") &&
                (i.color ?? "") === (color ?? "")
              )
          );
          if (isLoggedIn()) syncCartToBackend(next).catch(() => {});
          return { items: next };
        });
      },

      updateQuantity: (productId, quantity, size, color) => {
        if (quantity < 1) {
          get().removeItem(productId, size, color);
          return;
        }
        set((state) => {
          const next = state.items.map((i) =>
            i.productId === productId &&
            (i.size ?? "") === (size ?? "") &&
            (i.color ?? "") === (color ?? "")
              ? { ...i, quantity }
              : i
          );
          if (isLoggedIn()) syncCartToBackend(next).catch(() => {});
          return { items: next };
        });
      },

      clearCart: () => {
        set({ items: [] });
        if (isLoggedIn()) syncCartToBackend([]).catch(() => {});
      },

      setItems: (items) => set({ items }),

      syncWithBackend: async () => {
        if (!isLoggedIn()) return;
        const remote = await getCartFromBackend();
        if (remote != null && Array.isArray(remote) && remote.length > 0) {
          set({ items: remote });
        }
      },
    }),
    {
      name: STORAGE_KEY,
      partialize: (state) => ({ items: state.items }),
      onRehydrateStorage: () => () => {
        useCartStore.getState().setHydrated();
      },
    }
  )
);

/** Rehydrate from backend when user is logged in (call once on app load). */
export function useCartSync() {
  const syncWithBackend = useCartStore((s) => s.syncWithBackend);
  if (typeof window !== "undefined" && isLoggedIn()) {
    syncWithBackend();
  }
}
