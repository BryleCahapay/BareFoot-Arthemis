"use client";

import { useState, FormEvent, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    const name = params.get("name");
    const emailParam = params.get("email");
    const errorParam = params.get("error");

    if (token && name && emailParam) {
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify({ name, email: emailParam }));
      router.replace("/home");
    }
    if (errorParam) {
      setError("Google login failed. Please try again.");
    }
  }, [router]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Email and password are required");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!data.success) {
        setError(data.message);
        setLoading(false);
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      router.push("/home");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden text-slate-100">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/2253275/pexels-photo-2253275.jpeg?cs=srgb&dl=pexels-wildlittlethingsphoto-2253275.jpg&fm=jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      />
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative flex min-h-screen flex-col lg:flex-row items-stretch">
        {/* Left side - Branding/Hero */}
        <div className="flex w-full lg:w-1/2 flex-col justify-center px-8 sm:px-12 lg:px-16 pb-12 lg:pb-0">
          <p className="text-sm uppercase tracking-[0.32em] text-amber-300/90 font-semibold">
            Barefoot Arthemis
          </p>
          <h1 className="mt-6 max-w-lg text-5xl font-bold tracking-tight text-white sm:text-6xl">
            Welcome to your pet storefront
          </h1>
          <p className="mt-6 max-w-lg text-base leading-8 text-slate-300">
            Login to manage your store, orders, and customer pets with a clean
            ecommerce workflow. Built for pet lovers and sellers alike.
          </p>
        </div>

        {/* Right side - Form */}
        <div className="flex w-full lg:w-1/2 items-center justify-center px-8 sm:px-12 lg:px-16 pt-12 lg:pt-0 pb-16 sm:pb-20 lg:pb-24">
          <div className="w-full max-w-md space-y-7 rounded-3xl border border-slate-400/20 bg-slate-800/40 p-8 shadow-2xl backdrop-blur-xl">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-1 h-8 bg-gradient-to-b from-amber-500 to-amber-600 rounded-full" />
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-amber-400/90 font-semibold">
                    Barefoot Arthemis
                  </p>
                  <h2 className="text-3xl font-bold text-white mt-1">Sign in</h2>
                </div>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed pl-4">
                Access your pet store dashboard with a simple login to manage
                your store, orders, and customer pets.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  {error}
                </div>
              )}

              <label className="block text-sm">
                <span className="mb-2.5 block text-slate-300 font-medium text-xs uppercase tracking-[0.08em]">
                  Email:
                </span>
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-slate-500/30 bg-slate-700/30 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none transition focus:border-amber-400/60 focus:ring-4 focus:ring-amber-400/20 backdrop-blur-sm"
                />
              </label>

              <label className="block text-sm">
                <span className="mb-2.5 block text-slate-300 font-medium text-xs uppercase tracking-[0.08em]">
                  Password:
                </span>
                <input
                  type="password"
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-slate-500/30 bg-slate-700/30 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none transition focus:border-amber-400/60 focus:ring-4 focus:ring-amber-400/20 backdrop-blur-sm"
                />
              </label>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-slate-600 bg-slate-700/30 text-amber-500 focus:ring-amber-500/30 focus:ring-offset-0 accent-amber-500"
                  />
                  <span className="text-xs text-slate-400">Remember me</span>
                </label>
                <button type="button" className="text-xs font-medium text-amber-400 hover:text-amber-300 transition">
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-5 py-3 text-sm font-bold text-white transition hover:from-amber-600 hover:to-amber-700 shadow-lg shadow-amber-500/40 mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Signing in..." : "Login"}
              </button>
            </form>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-600/30" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-slate-800/40 px-3 text-slate-500">or continue with</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => router.push("/api/auth/google")}
              className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-600/30 bg-white/5 px-5 py-2.5 text-sm font-medium text-slate-300 backdrop-blur-sm transition hover:bg-white/10 hover:border-slate-500/40"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Sign in with Google
            </button>

            <p className="text-left text-sm text-slate-400 pt-2">
              Don&apos;t have an account?{" "}
              <Link
                href="/register"
                className="font-semibold text-amber-400 hover:text-amber-300 transition"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
