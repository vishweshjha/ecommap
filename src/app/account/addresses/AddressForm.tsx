"use client";

import type { Address } from "@/lib/types/address";

interface AddressFormProps {
  initial?: Address;
  onSubmit: (formData: FormData) => void | Promise<void>;
  onCancel: () => void;
  submitLabel: string;
}

export default function AddressForm({
  initial,
  onSubmit,
  onCancel,
  submitLabel,
}: AddressFormProps) {
  return (
    <form
      className="space-y-4 max-w-md"
      onSubmit={async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        await onSubmit(formData);
      }}
    >
      <div>
        <label htmlFor="addr-label" className="block text-sm font-medium text-neutral-700 mb-1">
          Label (optional)
        </label>
        <input
          id="addr-label"
          type="text"
          name="label"
          placeholder="e.g. Home, Office"
          defaultValue={initial?.label}
          className="w-full px-4 py-2 border border-neutral-300 rounded-lg text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent text-sm"
        />
      </div>
      <div>
        <label htmlFor="addr-line1" className="block text-sm font-medium text-neutral-700 mb-1">
          Address line 1 *
        </label>
        <input
          id="addr-line1"
          type="text"
          name="line1"
          required
          placeholder="Street address"
          defaultValue={initial?.line1}
          className="w-full px-4 py-2 border border-neutral-300 rounded-lg text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent text-sm"
        />
      </div>
      <div>
        <label htmlFor="addr-line2" className="block text-sm font-medium text-neutral-700 mb-1">
          Address line 2 (optional)
        </label>
        <input
          id="addr-line2"
          type="text"
          name="line2"
          placeholder="Apartment, suite, etc."
          defaultValue={initial?.line2}
          className="w-full px-4 py-2 border border-neutral-300 rounded-lg text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent text-sm"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="addr-city" className="block text-sm font-medium text-neutral-700 mb-1">
            City *
          </label>
          <input
            id="addr-city"
            type="text"
            name="city"
            required
            defaultValue={initial?.city}
            className="w-full px-4 py-2 border border-neutral-300 rounded-lg text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent text-sm"
          />
        </div>
        <div>
          <label htmlFor="addr-state" className="block text-sm font-medium text-neutral-700 mb-1">
            State / Province *
          </label>
          <input
            id="addr-state"
            type="text"
            name="state"
            required
            defaultValue={initial?.state}
            className="w-full px-4 py-2 border border-neutral-300 rounded-lg text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent text-sm"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="addr-zip" className="block text-sm font-medium text-neutral-700 mb-1">
            ZIP / Postal code *
          </label>
          <input
            id="addr-zip"
            type="text"
            name="zip"
            required
            defaultValue={initial?.zip}
            className="w-full px-4 py-2 border border-neutral-300 rounded-lg text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent text-sm"
          />
        </div>
        <div>
          <label htmlFor="addr-country" className="block text-sm font-medium text-neutral-700 mb-1">
            Country *
          </label>
          <input
            id="addr-country"
            type="text"
            name="country"
            required
            defaultValue={initial?.country}
            placeholder="e.g. United States"
            className="w-full px-4 py-2 border border-neutral-300 rounded-lg text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent text-sm"
          />
        </div>
      </div>
      <div>
        <label htmlFor="addr-phone" className="block text-sm font-medium text-neutral-700 mb-1">
          Phone (optional)
        </label>
        <input
          id="addr-phone"
          type="tel"
          name="phone"
          defaultValue={initial?.phone}
          className="w-full px-4 py-2 border border-neutral-300 rounded-lg text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent text-sm"
        />
      </div>
      <div>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            name="isDefault"
            value="on"
            defaultChecked={initial?.isDefault}
            className="w-4 h-4 rounded border-neutral-300 text-neutral-900 focus:ring-neutral-900"
          />
          <span className="text-sm text-neutral-700">Set as default address</span>
        </label>
      </div>
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="px-4 py-2 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-800 transition-colors"
        >
          {submitLabel}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-neutral-300 rounded-lg text-sm font-medium text-neutral-900 hover:bg-neutral-50 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
