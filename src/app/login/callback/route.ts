import { NextRequest } from "next/server";
import { redirect } from "next/navigation";
import { setSessionCookie } from "@/lib/auth/session";

const GOOGLE_TOKEN_URL = "https://oauth2.googleapis.com/token";
const GOOGLE_USERINFO_URL = "https://www.googleapis.com/oauth2/v2/userinfo";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const code = searchParams.get("code");
  const state = searchParams.get("state");
  const error = searchParams.get("error");

  if (error) {
    redirect(`/login?error=${encodeURIComponent(error)}`);
  }

  if (!code) {
    redirect("/login?error=missing_code");
  }

  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const redirectUri = `${baseUrl}/login/callback`;

  if (!clientId || !clientSecret) {
    redirect("/login?error=config");
  }

  const tokenRes = await fetch(GOOGLE_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: redirectUri,
      grant_type: "authorization_code",
    }),
  });

  if (!tokenRes.ok) {
    const err = await tokenRes.text();
    console.error("Google token exchange failed:", err);
    redirect("/login?error=token_exchange");
  }

  const tokens = (await tokenRes.json()) as {
    access_token?: string;
    id_token?: string;
  };

  const accessToken = tokens.access_token;
  if (!accessToken) {
    redirect("/login?error=no_token");
  }

  const userRes = await fetch(GOOGLE_USERINFO_URL, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!userRes.ok) {
    redirect("/login?error=userinfo");
  }

  const user = (await userRes.json()) as {
    id: string;
    email?: string;
    verified_email?: boolean;
    name?: string;
  };

  const email = user.email?.trim();
  if (!email) {
    redirect("/login?error=no_email");
  }

  await setSessionCookie({
    userId: user.id,
    email,
  });

  let redirectTo = "/account";
  if (state) {
    try {
      const decoded = JSON.parse(
        Buffer.from(state, "base64url").toString("utf8")
      );
      if (typeof decoded.redirectTo === "string" && decoded.redirectTo.startsWith("/")) {
        redirectTo = decoded.redirectTo;
      }
    } catch {
      // ignore invalid state
    }
  }

  redirect(redirectTo);
}
