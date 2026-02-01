"use server";

import { getSession } from "@/lib/auth/session";
import { getOrderForUser, updateOrderStatus } from "@/lib/data/orders";

export type CancelOrderResult =
  | { success: true }
  | { success: false; error: string };

function canCancel(order: { status: string }): boolean {
  return order.status !== "cancelled" && order.status !== "delivered";
}

export async function cancelOrderAction(orderId: string): Promise<CancelOrderResult> {
  const session = await getSession();
  if (!session) return { success: false, error: "Please log in." };

  const order = await getOrderForUser(session.userId, orderId);
  if (!order) return { success: false, error: "Order not found." };
  if (!canCancel(order)) return { success: false, error: "Order cannot be cancelled." };

  await updateOrderStatus(orderId, "cancelled");
  return { success: true };
}
