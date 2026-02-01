"use server";

export interface AddToCartInput {
  productId: string;
  slug: string;
  category: string;
  name: string;
  price: number;
  salePrice?: number;
  image: string;
  quantity: number;
  size?: string;
  color?: string;
}

export async function addToCartAction(
  input: AddToCartInput
): Promise<{ success: true } | { success: false; error: string }> {
  // Validate
  if (
    !input.productId ||
    !input.slug ||
    !input.category ||
    !input.name ||
    typeof input.price !== "number" ||
    input.price < 0 ||
    !input.image ||
    typeof input.quantity !== "number" ||
    input.quantity < 1
  ) {
    return { success: false, error: "Invalid item" };
  }

  // In a real app: persist to DB/session and sync with client.
  // For now we validate only; client holds cart state (optimistic).
  return { success: true };
}
