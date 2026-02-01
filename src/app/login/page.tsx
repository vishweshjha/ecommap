import { Metadata } from "next";
import Link from "next/link";
import { createCsrfToken } from "@/lib/auth/csrf";
import { getSession } from "@/lib/auth/session";
import { redirect } from "next/navigation";
import LoginForm from "./LoginForm";
import { generateSEO } from "@/lib/utils/seo";

export const metadata: Metadata = generateSEO({
  title: "Log in",
  description: "Log in to your account.",
  canonical: "/login",
});

interface PageProps {
  searchParams: Promise<{ redirectTo?: string; error?: string }>;
}

const ERROR_MESSAGES: Record<string, string> = {
  access_denied: "Sign-in was cancelled.",
  missing_code: "Sign-in failed. Please try again.",
  config: "Sign-in is not configured.",
  token_exchange: "Sign-in failed. Please try again.",
  no_token: "Sign-in failed. Please try again.",
  userinfo: "Sign-in failed. Please try again.",
  no_email: "We could not get your email from Google.",
};

export default async function LoginPage({ searchParams }: PageProps) {
  const session = await getSession();
  if (session) redirect("/account");

  const { redirectTo, error: errorCode } = await searchParams;
  const csrfToken = await createCsrfToken();
  const errorMessage = errorCode ? ERROR_MESSAGES[errorCode] ?? "Something went wrong. Please try again." : null;

  return (
    <div className="container py-12 lg:py-20">
      <div className="max-w-md mx-auto">
        <h1
          className="text-3xl md:text-4xl font-sans font-semibold text-neutral-900 mb-2"
        >
          Log in
        </h1>
        <p className="text-neutral-600 mb-8">
          Sign in to your account to manage orders and preferences.
        </p>
        {errorMessage && (
        <div
          className="mb-6 rounded-lg bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-800"
          role="alert"
        >
          {errorMessage}
        </div>
      )}
        <LoginForm csrfToken={csrfToken} redirectTo={redirectTo ?? undefined} />
        <p className="mt-8 text-center text-sm text-neutral-500">
          Don&apos;t have an account?{" "}
          <Link href={redirectTo ? `/register?redirectTo=${encodeURIComponent(redirectTo)}` : "/register"} className="text-neutral-900 underline hover:no-underline">
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
}
