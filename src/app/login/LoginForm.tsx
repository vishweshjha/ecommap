"use client";

import { useActionState, useState } from "react";
import { loginAction, getGoogleAuthUrlAction } from "./actions";
import type { LoginState } from "./actions";

interface LoginFormProps {
  csrfToken: string;
  redirectTo?: string;
}

export default function LoginForm({ csrfToken, redirectTo }: LoginFormProps) {
  const [state, formAction, isPending] = useActionState<LoginState | null, FormData>(
    loginAction,
    null
  );
  const [googleError, setGoogleError] = useState<string | null>(null);

  const handleGoogleClick = async () => {
    setGoogleError(null);
    const result = await getGoogleAuthUrlAction(redirectTo);
    if ("error" in result) {
      setGoogleError(result.error);
      return;
    }
    window.location.href = result.url;
  };

  return (
    <div className="space-y-6">
      {/* OAuth: Google */}
      <div>
        <button
          type="button"
          onClick={handleGoogleClick}
          disabled={isPending}
          className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-neutral-300 rounded-lg text-neutral-900 bg-white hover:bg-neutral-50 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden>
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          <span className="text-sm font-medium">Continue with Google</span>
        </button>
        {googleError && (
          <p className="mt-2 text-sm text-red-600" role="alert">
            {googleError}
          </p>
        )}
      </div>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-neutral-200" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="bg-white px-4 text-neutral-500">or</span>
        </div>
      </div>

      {/* Email + Password */}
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
          <label htmlFor="login-email" className="block text-sm font-medium text-neutral-700 mb-1">
            Email
          </label>
          <input
            id="login-email"
            type="email"
            name="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
            aria-invalid={!!state?.fieldErrors?.email}
            aria-describedby={state?.fieldErrors?.email ? "login-email-error" : undefined}
          />
          {state?.fieldErrors?.email && (
            <p id="login-email-error" className="mt-1 text-sm text-red-600" role="alert">
              {state.fieldErrors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="login-password" className="block text-sm font-medium text-neutral-700 mb-1">
            Password
          </label>
          <input
            id="login-password"
            type="password"
            name="password"
            autoComplete="current-password"
            required
            minLength={8}
            placeholder="••••••••"
            className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
            aria-invalid={!!state?.fieldErrors?.password}
            aria-describedby={state?.fieldErrors?.password ? "login-password-error" : undefined}
          />
          {state?.fieldErrors?.password && (
            <p id="login-password-error" className="mt-1 text-sm text-red-600" role="alert">
              {state.fieldErrors.password}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full px-4 py-3 bg-neutral-900 text-white text-sm font-medium tracking-widest uppercase rounded-lg hover:bg-neutral-800 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isPending ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}
