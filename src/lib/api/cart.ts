import { CartItem } from "@/lib/types/cart";

/**
 * Fetch cart from backend for logged-in users.
 * Returns null if not logged in or API unavailable.
 */
export async function getCartFromBackend(): Promise<CartItem[] | null> {
  // In a real app: check auth, then GET /api/cart
  // const session = await getSession();
  // if (!session?.user) return null;
  // const res = await fetch('/api/cart', { credentials: 'include' });
  // if (!res.ok) return null;
  // return res.json();
  return null;
}

/**
 * Sync local cart to backend for logged-in users.
 * Call after cart changes (add, update, remove).
 */
export async function syncCartToBackend(items: CartItem[]): Promise<boolean> {
  // In a real app: check auth, then PUT /api/cart with items
  // const session = await getSession();
  // if (!session?.user) return false;
  // const res = await fetch('/api/cart', {
  //   method: 'PUT',
  //   body: JSON.stringify({ items }),
  //   credentials: 'include',
  // });
  // return res.ok;
  return true;
}
