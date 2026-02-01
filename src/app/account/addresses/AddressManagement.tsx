"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Address } from "@/lib/types/address";
import {
  addAddressAction,
  updateAddressAction,
  deleteAddressAction,
  setDefaultAddressAction,
} from "./actions";
import AddressForm from "./AddressForm";

interface AddressManagementProps {
  initialAddresses: Address[];
}

export default function AddressManagement({
  initialAddresses,
}: AddressManagementProps) {
  const router = useRouter();
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const refresh = () => router.refresh();

  const handleAdd = async (formData: FormData) => {
    setError(null);
    const result = await addAddressAction(formData);
    if (result.success) {
      setShowAddForm(false);
      refresh();
    } else {
      setError(result.error);
    }
  };

  const handleUpdate = async (id: string, formData: FormData) => {
    setError(null);
    const result = await updateAddressAction(id, formData);
    if (result.success) {
      setEditingId(null);
      refresh();
    } else {
      setError(result.error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Remove this address?")) return;
    setError(null);
    setDeletingId(id);
    const result = await deleteAddressAction(id);
    setDeletingId(null);
    if (result.success) refresh();
    else setError(result.error);
  };

  const handleSetDefault = async (id: string) => {
    setError(null);
    const result = await setDefaultAddressAction(id);
    if (result.success) refresh();
    else setError(result.error);
  };

  return (
    <div className="space-y-8">
      {error && (
        <div
          className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700"
          role="alert"
        >
          {error}
        </div>
      )}

      {/* Add new */}
      <div>
        {!showAddForm ? (
          <button
            type="button"
            onClick={() => setShowAddForm(true)}
            className="px-4 py-2 border border-neutral-300 rounded-lg text-sm font-medium text-neutral-900 hover:bg-neutral-50 transition-colors"
          >
            + Add new address
          </button>
        ) : (
          <div className="border border-neutral-200 rounded-lg p-6 bg-neutral-50/50">
            <h2 className="text-lg font-semibold text-neutral-900 mb-4">
              New address
            </h2>
            <AddressForm
              onSubmit={handleAdd}
              onCancel={() => setShowAddForm(false)}
              submitLabel="Save address"
            />
          </div>
        )}
      </div>

      {/* List */}
      <div className="space-y-4">
        {initialAddresses.length === 0 && !showAddForm ? (
          <p className="text-neutral-600">No saved addresses yet.</p>
        ) : (
          <ul className="space-y-4">
            {initialAddresses.map((addr) => (
              <li key={addr.id}>
                {editingId === addr.id ? (
                  <div className="border border-neutral-200 rounded-lg p-6 bg-white">
                    <h2 className="text-lg font-semibold text-neutral-900 mb-4">
                      Edit address
                    </h2>
                    <AddressForm
                      initial={addr}
                      onSubmit={(formData) => handleUpdate(addr.id, formData)}
                      onCancel={() => setEditingId(null)}
                      submitLabel="Save changes"
                    />
                  </div>
                ) : (
                  <div className="border border-neutral-200 rounded-lg p-6 bg-white flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div>
                      {addr.label && (
                        <p className="font-medium text-neutral-900 mb-1">
                          {addr.label}
                        </p>
                      )}
                      {addr.isDefault && (
                        <span className="inline-block text-xs font-medium text-neutral-600 bg-neutral-100 px-2 py-0.5 rounded mb-2">
                          Default
                        </span>
                      )}
                      <p className="text-neutral-700 text-sm">
                        {addr.line1}
                        {addr.line2 && `, ${addr.line2}`}
                        <br />
                        {addr.city}, {addr.state} {addr.zip}
                        <br />
                        {addr.country}
                        {addr.phone && (
                          <>
                            <br />
                            {addr.phone}
                          </>
                        )}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setEditingId(addr.id)}
                        className="text-sm font-medium text-neutral-900 hover:text-neutral-600 underline"
                      >
                        Edit
                      </button>
                      {!addr.isDefault && (
                        <button
                          type="button"
                          onClick={() => handleSetDefault(addr.id)}
                          className="text-sm font-medium text-neutral-900 hover:text-neutral-600 underline"
                        >
                          Set as default
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDelete(addr.id)}
                        disabled={deletingId === addr.id}
                        className="text-sm font-medium text-red-600 hover:text-red-700 underline disabled:opacity-60"
                      >
                        {deletingId === addr.id ? "Removing…" : "Delete"}
                      </button>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
