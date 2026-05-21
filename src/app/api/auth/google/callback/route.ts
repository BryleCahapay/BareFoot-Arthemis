import { NextResponse } from "next/server";
import { registerUser, loginUser } from "@/lib/auth";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");
  const error = searchParams.get("error");

  if (error || !code) {
    return NextResponse.redirect(new URL("/?error=google_auth_failed", request.url));
  }

  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const redirectUri = process.env.GOOGLE_REDIRECT_URI || "http://localhost:3000/api/auth/google/callback";

  if (!clientId || !clientSecret) {
    return NextResponse.redirect(new URL("/?error=google_not_configured", request.url));
  }

  try {
    // Exchange code for tokens
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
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

    const tokenData = await tokenRes.json();

    if (!tokenData.id_token) {
      return NextResponse.redirect(new URL("/?error=token_exchange_failed", request.url));
    }

    // Decode Google ID token
    const payload = JSON.parse(Buffer.from(tokenData.id_token.split(".")[1], "base64").toString());
    const name = payload.name || "Google User";
    const email = payload.email || "";

    if (!email) {
      return NextResponse.redirect(new URL("/?error=no_email", request.url));
    }

    // Register or login
    registerUser(name, "google_" + email.split("@")[0], email, "+63 900 000 0000", "google-oauth");
    const loginResult = loginUser(email, "");

    if (loginResult.success) {
      const homeUrl = new URL("/home", request.url);
      homeUrl.searchParams.set("token", loginResult.token || "");
      homeUrl.searchParams.set("name", loginResult.user?.name || "");
      homeUrl.searchParams.set("email", loginResult.user?.email || "");
      return NextResponse.redirect(homeUrl);
    }

    return NextResponse.redirect(new URL("/?error=login_failed", request.url));
  } catch {
    return NextResponse.redirect(new URL("/?error=server_error", request.url));
  }
}
