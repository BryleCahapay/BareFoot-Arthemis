import { NextResponse } from "next/server";
import { registerUser } from "@/lib/auth";

// For real Google OAuth, set these in your .env file:
// GOOGLE_CLIENT_ID=xxx.apps.googleusercontent.com
// GOOGLE_CLIENT_SECRET=GOCSPX-xxx
// GOOGLE_REDIRECT_URI=http://localhost:3000/api/auth/google/callback

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID || "";
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET || "";
const REDIRECT_URI = process.env.GOOGLE_REDIRECT_URI || "http://localhost:3000/api/auth/google/callback";

// GET: Redirect user to Google OAuth consent screen
export async function GET() {
  if (GOOGLE_CLIENT_ID) {
    // Real Google OAuth flow
    const params = new URLSearchParams({
      client_id: GOOGLE_CLIENT_ID,
      redirect_uri: REDIRECT_URI,
      response_type: "code",
      scope: "openid email profile",
      access_type: "offline",
      prompt: "consent",
    });
    return NextResponse.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params}`);
  }

  // DEMO MODE: Simulated Google login when no credentials are configured
  const demoUser = {
    name: "Google User",
    email: "googleuser_" + Math.random().toString(36).substring(2, 6) + "@gmail.com",
  };

  const result = registerUser(
    demoUser.name,
    "google_" + demoUser.email.split("@")[0],
    demoUser.email,
    "+63 900 000 0000",
    "google-oauth-" + Math.random().toString(36).substring(2)
  );

  if (result.success) {
    const { loginUser } = await import("@/lib/auth");
    const loginResult = loginUser(demoUser.email, "");
    if (loginResult.success) {
      const url = new URL("/home", process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000");
      url.searchParams.set("token", loginResult.token || "");
      url.searchParams.set("name", loginResult.user?.name || "");
      url.searchParams.set("email", loginResult.user?.email || "");
      return NextResponse.redirect(url);
    }
  }

  const url = new URL("/", process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000");
  url.searchParams.set("error", "google_login_failed");
  return NextResponse.redirect(url);
}

// POST: Exchange Google authorization code for tokens
export async function POST(request: Request) {
  try {
    const { code } = await request.json();

    if (!code) {
      return NextResponse.json({ success: false, message: "Authorization code is required" }, { status: 400 });
    }

    if (GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET) {
      // Exchange code for tokens with Google
      const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          code,
          client_id: GOOGLE_CLIENT_ID,
          client_secret: GOOGLE_CLIENT_SECRET,
          redirect_uri: REDIRECT_URI,
          grant_type: "authorization_code",
        }),
      });

      const tokenData = await tokenRes.json();
      if (!tokenData.id_token) {
        return NextResponse.json({ success: false, message: "Failed to get token" }, { status: 400 });
      }

      // Decode the ID token to get user info
      const payload = JSON.parse(Buffer.from(tokenData.id_token.split(".")[1], "base64").toString());
      const { name, email } = payload;

      const result = registerUser(name || "Google User", "google_" + (email?.split("@")[0] || ""), email, "", "google-oauth");

      if (result.success) {
        const { loginUser } = await import("@/lib/auth");
        const loginResult = loginUser(email, "");
        return NextResponse.json(loginResult);
      }

      return NextResponse.json({ success: false, message: "Failed to create user" }, { status: 500 });
    }

    return NextResponse.json({ success: false, message: "Google OAuth not configured" }, { status: 501 });
  } catch {
    return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 });
  }
}
