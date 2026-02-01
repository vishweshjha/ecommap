"use client";

import { useMemo } from "react";
import { cn } from "@/lib/utils/cn";

export type StrengthLevel = "empty" | "weak" | "medium" | "strong";

function getStrength(password: string): StrengthLevel {
  if (!password) return "empty";
  const len = password.length;
  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[^a-zA-Z0-9]/.test(password);
  const criteria = [len >= 8, hasLower, hasUpper, hasNumber, hasSpecial].filter(Boolean).length;
  if (len < 6 || criteria <= 1) return "weak";
  if (len >= 8 && criteria >= 4) return "strong";
  return "medium";
}

const config: Record<StrengthLevel, { label: string; width: string; color: string }> = {
  empty: { label: "", width: "w-0", color: "bg-transparent" },
  weak: { label: "Weak", width: "w-1/3", color: "bg-red-500" },
  medium: { label: "Medium", width: "w-2/3", color: "bg-amber-500" },
  strong: { label: "Strong", width: "w-full", color: "bg-green-600" },
};

export interface PasswordStrengthProps {
  password: string;
  className?: string;
}

export default function PasswordStrength({ password, className }: PasswordStrengthProps) {
  const strength = useMemo(() => getStrength(password), [password]);
  const { label, width, color } = config[strength];

  if (strength === "empty") return null;

  return (
    <div className={cn("space-y-1", className)}>
      <div className="flex gap-1 h-1.5 bg-neutral-200 rounded-full overflow-hidden">
        <div
          className={cn("h-full rounded-full transition-all duration-300", width, color)}
          role="progressbar"
          aria-valuenow={strength === "weak" ? 33 : strength === "medium" ? 66 : 100}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Password strength: ${label}`}
        />
      </div>
      <p className="text-xs text-neutral-500">{label}</p>
    </div>
  );
}
