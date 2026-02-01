"use server";

import { redirect } from "next/navigation";
import { verifyCsrfToken } from "@/lib/auth/csrf";
import { setSessionCookie } from "@/lib/auth/session";
import {
  validateEmail,
  validatePasswordLength,
  validatePasswordStrong,
} from "@/lib/auth/validation";

export interface RegisterState {
  error?: string;
  fieldErrors?: {
    email?: string;
    password?: string;
    confirmPassword?: string;
    terms?: string;
  };
}

/**
 * Mock: create user in DB. In production, hash password (bcrypt) and insert user.
 */
async function createUser(
  email: string,
  _password: string
): Promise<{ userId: string; email: string }> {
  const normalizedEmail = email.trim().toLowerCase();
  // Demo: no DB; generate a deterministic id from email.
  const userId = "user-" + Buffer.from(normalizedEmail, "utf8").toString("base64url").slice(0, 12);
  return { userId, email: normalizedEmail };
}

export async function registerAction(
  _prevState: RegisterState | null,
  formData: FormData
): Promise<RegisterState> {
  const csrfToken = formData.get("csrfToken") as string | null;
  const validCsrf = await verifyCsrfToken(csrfToken);
  if (!validCsrf) {
    return { error: "Invalid request. Please try again." };
  }

  const emailRaw = formData.get("email");
  const passwordRaw = formData.get("password");
  const confirmPasswordRaw = formData.get("confirmPassword");
  const termsRaw = formData.get("terms");

  const fieldErrors: RegisterState["fieldErrors"] = {};

  if (!validateEmail(emailRaw)) {
    const emailStr = typeof emailRaw === "string" ? emailRaw : "";
    fieldErrors.email = !emailStr.trim()
      ? "Email is required"
      : "Please enter a valid email address.";
  }

  if (!validatePasswordLength(passwordRaw)) {
    fieldErrors.password =
      typeof passwordRaw === "string"
        ? "Password must be at least 8 characters"
        : "Password is required";
  } else if (passwordRaw && !validatePasswordStrong(passwordRaw as string)) {
    fieldErrors.password =
      "Use at least 8 characters with uppercase, lowercase, and a number or symbol.";
  }

  const password = typeof passwordRaw === "string" ? passwordRaw : "";
  const confirmPassword =
    typeof confirmPasswordRaw === "string" ? confirmPasswordRaw : "";
  if (password && password !== confirmPassword) {
    fieldErrors.confirmPassword = "Passwords do not match.";
  }
  if (!confirmPassword.trim()) {
    fieldErrors.confirmPassword = "Please confirm your password.";
  }

  const termsAccepted = termsRaw === "on" || termsRaw === "true";
  if (!termsAccepted) {
    fieldErrors.terms = "You must accept the terms and conditions.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { fieldErrors };
  }

  const email = (emailRaw as string).trim().toLowerCase();

  const user = await createUser(email, password);
  await setSessionCookie({ userId: user.userId, email: user.email });

  const redirectTo = (formData.get("redirectTo") as string) || "/account";
  redirect(redirectTo);
}
