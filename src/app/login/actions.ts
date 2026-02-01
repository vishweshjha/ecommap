"use server";

import { redirect } from "next/navigation";
import { verifyCsrfToken } from "@/lib/auth/csrf";
import { setSessionCookie } from "@/lib/auth/session";

export interface LoginState {
  error?: string;
  fieldErrors?: { email?: string; password?: string };
}

/**
 * Validate email format and presence.
 */
function validateEmail(email: unknown): email is string {
  if (typeof email !== "string" || !email.trim()) return false;
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.trim());
}

/**
 * Validate password (min length, etc.).
 */
function validatePassword(password: unknown): password is string {
  if (typeof password !== "string") return false;
  return password.length >= 8;
}

/**
 * Mock credential check. In production, verify against your DB and use bcrypt for password.
 */
async function verifyCredentials(
  email: string,
  password: string
): Promise<{ userId: string; email: string } | null> {
  const normalizedEmail = email.trim().toLowerCase();
  // Demo: accept demo@example.com / password123
  if (
    normalizedEmail === "demo@example.com" &&
    password === "password123"
  ) {
    return { userId: "demo-user-id", email: normalizedEmail };
  }
  return null;
}

export async function loginAction(
  _prevState: LoginState | null,
  formData: FormData
): Promise<LoginState> {
  const csrfToken = formData.get("csrfToken") as string | null;
  const validCsrf = await verifyCsrfToken(csrfToken);
  if (!validCsrf) {
    return { error: "Invalid request. Please try again." };
  }

  const emailRaw = formData.get("email");
  const passwordRaw = formData.get("password");

  const fieldErrors: LoginState["fieldErrors"] = {};
  if (!validateEmail(emailRaw)) {
    const emailStr = typeof emailRaw === "string" ? emailRaw : "";
    fieldErrors.email = !emailStr.trim()
      ? "Email is required"
      : "Please enter a valid email address.";
  }
  if (!validatePassword(passwordRaw)) {
    fieldErrors.password =
      typeof passwordRaw === "string"
        ? "Password must be at least 8 characters"
        : "Password is required";
  }
  if (Object.keys(fieldErrors).length > 0) {
    return { fieldErrors };
  }

  const email = (emailRaw as string).trim().toLowerCase();
  const password = passwordRaw as string;

  const user = await verifyCredentials(email, password);
  if (!user) {
    return { error: "Invalid email or password." };
  }

  await setSessionCookie({ userId: user.userId, email: user.email });
  const redirectTo = (formData.get("redirectTo") as string) || "/account";
  redirect(redirectTo);
}

/**
 * Returns the Google OAuth URL for "Sign in with Google".
 * Set GOOGLE_CLIENT_ID and NEXT_PUBLIC_APP_URL (or use request URL) in env.
 */
export async function getGoogleAuthUrlAction(
  redirectTo?: string
): Promise<{ url: string } | { error: string }> {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const callbackUrl = `${baseUrl}/login/callback`;

  if (!clientId) {
    return { error: "Google sign-in is not configured." };
  }

  const state = redirectTo
    ? Buffer.from(JSON.stringify({ redirectTo })).toString("base64url")
    : "";
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: callbackUrl,
    response_type: "code",
    scope: "openid email profile",
    ...(state && { state }),
  });
  const url = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
  return { url };
}
