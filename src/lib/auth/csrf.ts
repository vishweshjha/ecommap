import { cookies } from "next/headers";
import { randomBytes, timingSafeEqual } from "crypto";

const CSRF_COOKIE = "csrf-token";
const CSRF_MAX_AGE = 60 * 60; // 1 hour

export async function createCsrfToken(): Promise<string> {
  const token = randomBytes(32).toString("hex");
  const cookieStore = await cookies();
  cookieStore.set(CSRF_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: CSRF_MAX_AGE,
  });
  return token;
}

export async function verifyCsrfToken(formToken: string | null): Promise<boolean> {
  if (!formToken || typeof formToken !== "string") return false;
  const cookieStore = await cookies();
  const cookieToken = cookieStore.get(CSRF_COOKIE)?.value;
  if (!cookieToken) return false;
  try {
    return timingSafeEqual(
      Buffer.from(cookieToken, "utf8"),
      Buffer.from(formToken, "utf8")
    );
  } catch {
    return false;
  }
}
