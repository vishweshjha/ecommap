import { randomBytes } from "crypto";
import type { ReturnRequest, ReturnReason } from "@/lib/types/return";

/** Admin-driven return reasons. */
const RETURN_REASONS: ReturnReason[] = [
  { id: "wrong_size", label: "Wrong size" },
  { id: "changed_mind", label: "Changed my mind", refundOnly: true },
  { id: "defective", label: "Defective or damaged" },
  { id: "not_as_described", label: "Not as described" },
  { id: "other", label: "Other", refundOnly: true },
];

const store = new Map<string, ReturnRequest[]>();

function generateId(): string {
  return "RET-" + randomBytes(6).toString("hex").toUpperCase();
}

export async function getReturnReasons(): Promise<ReturnReason[]> {
  return [...RETURN_REASONS];
}

export async function getReturnReasonById(id: string): Promise<ReturnReason | null> {
  return RETURN_REASONS.find((r) => r.id === id) ?? null;
}

export async function createReturnRequest(params: {
  orderId: string;
  userId: string;
  itemRef: { productId: string; size?: string; color?: string };
  reasonId: string;
  reasonLabel: string;
}): Promise<ReturnRequest> {
  const list = store.get(params.userId) ?? [];
  const now = new Date().toISOString();
  const req: ReturnRequest = {
    id: generateId(),
    orderId: params.orderId,
    userId: params.userId,
    itemRef: params.itemRef,
    reasonId: params.reasonId,
    reasonLabel: params.reasonLabel,
    status: "requested",
    refundStatus: "pending",
    createdAt: now,
    updatedAt: now,
  };
  list.push(req);
  store.set(params.userId, list);
  return req;
}

export async function getReturnRequestsByUserId(userId: string): Promise<ReturnRequest[]> {
  const list = store.get(userId) ?? [];
  return [...list].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function getReturnRequestById(
  userId: string,
  returnId: string
): Promise<ReturnRequest | null> {
  const list = store.get(userId) ?? [];
  return list.find((r) => r.id === returnId) ?? null;
}

export async function getReturnsByOrderId(
  userId: string,
  orderId: string
): Promise<ReturnRequest[]> {
  const list = store.get(userId) ?? [];
  return list.filter((r) => r.orderId === orderId);
}
