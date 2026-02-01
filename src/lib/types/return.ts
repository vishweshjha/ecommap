export type ReturnStatus =
  | "requested"   // customer submitted
  | "approved"   // admin approved
  | "received"   // we received the item
  | "refunded"   // refund processed
  | "rejected";

export type RefundStatus = "pending" | "processing" | "completed" | "failed";

/** Predefined return reasons (admin-driven rules). */
export interface ReturnReason {
  id: string;
  label: string;
  /** If true, only refund; no exchange. */
  refundOnly?: boolean;
}

export interface ReturnRequest {
  id: string;
  orderId: string;
  userId: string;
  /** Order item index or productId+size+color to identify line. */
  itemRef: { productId: string; size?: string; color?: string };
  reasonId: string;
  reasonLabel: string;
  status: ReturnStatus;
  refundStatus: RefundStatus;
  /** Admin notes. */
  notes?: string;
  createdAt: string;
  updatedAt: string;
}
