"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { registerAction } from "./actions";
import type { RegisterState } from "./actions";
import PasswordStrength from "@/components/molecules/PasswordStrength";

interface RegisterFormProps {
  csrfToken: string;
  redirectTo?: string;
}

export default function RegisterForm({ csrfToken, redirectTo }: RegisterFormProps) {
  const [state, formAction, isPending] = useActionState<
    RegisterState | null,
    FormData
  >(registerAction, null);
  const [password, setPassword] = useState("");

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="csrfToken" value={csrfToken} />
      {redirectTo && (
        <input type="hidden" name="redirectTo" value={redirectTo} />
      )}

      {state?.error && (
        <div
          className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700"
          role="alert"
        >
          {state.error}
        </div>
      )}

      <div>
        <label
          htmlFor="register-email"
          className="block text-sm font-medium text-neutral-700 mb-1"
        >
          Email
        </label>
        <input
          id="register-email"
          type="email"
          name="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
          className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
          aria-invalid={!!state?.fieldErrors?.email}
          aria-describedby={
            state?.fieldErrors?.email ? "register-email-error" : undefined
          }
        />
        {state?.fieldErrors?.email && (
          <p
            id="register-email-error"
            className="mt-1 text-sm text-red-600"
            role="alert"
          >
            {state.fieldErrors.email}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="register-password"
          className="block text-sm font-medium text-neutral-700 mb-1"
        >
          Password
        </label>
        <input
          id="register-password"
          type="password"
          name="password"
          autoComplete="new-password"
          required
          minLength={8}
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
          aria-invalid={!!state?.fieldErrors?.password}
          aria-describedby={
            state?.fieldErrors?.password
              ? "register-password-error"
              : undefined
          }
        />
        <PasswordStrength password={password} className="mt-2" />
        {state?.fieldErrors?.password && (
          <p
            id="register-password-error"
            className="mt-1 text-sm text-red-600"
            role="alert"
          >
            {state.fieldErrors.password}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="register-confirm-password"
          className="block text-sm font-medium text-neutral-700 mb-1"
        >
          Confirm password
        </label>
        <input
          id="register-confirm-password"
          type="password"
          name="confirmPassword"
          autoComplete="new-password"
          required
          minLength={8}
          placeholder="••••••••"
          className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
          aria-invalid={!!state?.fieldErrors?.confirmPassword}
          aria-describedby={
            state?.fieldErrors?.confirmPassword
              ? "register-confirm-password-error"
              : undefined
          }
        />
        {state?.fieldErrors?.confirmPassword && (
          <p
            id="register-confirm-password-error"
            className="mt-1 text-sm text-red-600"
            role="alert"
          >
            {state.fieldErrors.confirmPassword}
          </p>
        )}
      </div>

      <div>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            name="terms"
            value="on"
            required
            className="mt-1 w-4 h-4 rounded border-neutral-300 text-neutral-900 focus:ring-neutral-900"
            aria-invalid={!!state?.fieldErrors?.terms}
            aria-describedby={
              state?.fieldErrors?.terms ? "register-terms-error" : undefined
            }
          />
          <span className="text-sm text-neutral-700">
            I agree to the{" "}
            <Link
              href="/terms"
              className="text-neutral-900 underline hover:no-underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Terms & Conditions
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="text-neutral-900 underline hover:no-underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {state?.fieldErrors?.terms && (
          <p
            id="register-terms-error"
            className="mt-1 text-sm text-red-600"
            role="alert"
          >
            {state.fieldErrors.terms}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full px-4 py-3 bg-neutral-900 text-white text-sm font-medium tracking-widest uppercase rounded-lg hover:bg-neutral-800 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isPending ? "Creating account…" : "Create account"}
      </button>
    </form>
  );
}
