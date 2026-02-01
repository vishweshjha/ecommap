"use server";

import { getSession } from "@/lib/auth/session";
import { getOrderForUser } from "@/lib/data/orders";
import {
  getReturnReasons,
  createReturnRequest,
  getReturnRequestsByUserId,
  getReturnRequestById,
  getReturnsByOrderId,
} from "@/lib/data/returns";

export type ReturnActionResult =
  | { success: true; returnId?: string }
  | { success: false; error: string };

const RETURN_WINDOW_DAYS = 30;

function isEligibleForReturn(order: {
  status: string;
  createdAt: string;
}): boolean {
  if (order.status !== "delivered" && order.status !== "shipped") return false;
  const created = new Date(order.createdAt);
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - RETURN_WINDOW_DAYS);
  return created >= cutoff;
}

export async function getReturnEligibilityAction(orderId: string): Promise<
  | { eligible: true; order: Awaited<ReturnType<typeof getOrderForUser>> }
  | { eligible: false; error: string }
> {
  const session = await getSession();
  if (!session) return { eligible: false, error: "Please log in." };

  const order = await getOrderForUser(session.userId, orderId);
  if (!order) return { eligible: false, error: "Order not found." };
  if (!isEligibleForReturn(order)) {
    return {
      eligible: false,
      error: "This order is not eligible for return (window or status).",
    };
  }
  return { eligible: true, order };
}

export async function getReturnReasonsAction() {
  return getReturnReasons();
}

export async function submitReturnAction(
  orderId: string,
  itemRef: { productId: string; size?: string; color?: string },
  reasonId: string
): Promise<ReturnActionResult> {
  const session = await getSession();
  if (!session) return { success: false, error: "Please log in." };

  const order = await getOrderForUser(session.userId, orderId);
  if (!order) return { success: false, error: "Order not found." };
  if (!isEligibleForReturn(order)) {
    return { success: false, error: "Order not eligible for return." };
  }

  const reasons = await getReturnReasons();
  const reason = reasons.find((r) => r.id === reasonId);
  if (!reason) return { success: false, error: "Invalid reason." };

  const req = await createReturnRequest({
    orderId,
    userId: session.userId,
    itemRef,
    reasonId,
    reasonLabel: reason.label,
  });
  return { success: true, returnId: req.id };
}

export async function getMyReturnsAction() {
  const session = await getSession();
  if (!session) return [];
  return getReturnRequestsByUserId(session.userId);
}

export async function getReturnDetailAction(returnId: string) {
  const session = await getSession();
  if (!session) return null;
  return getReturnRequestById(session.userId, returnId);
}

export async function getOrderReturnsAction(orderId: string) {
  const session = await getSession();
  if (!session) return [];
  return getReturnsByOrderId(session.userId, orderId);
}
