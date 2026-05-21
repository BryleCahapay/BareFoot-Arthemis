"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!name || !username || !email || !phone || !password || !confirmPassword) {
      setError("All fields are required");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, username, email, phone, password }),
      });

      const data = await res.json();

      if (!data.success) {
        setError(data.message);
        setLoading(false);
        return;
      }

      setSuccess("Account created successfully! Redirecting to login...");
      setTimeout(() => router.push("/"), 1500);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100"
      style={{
        backgroundImage:
          "url('https://images.pexels.com/photos/2253275/pexels-photo-2253275.jpeg?cs=srgb&dl=pexels-wildlittlethingsphoto-2253275.jpg&fm=jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/40 via-slate-950/20 to-transparent" />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at top left, rgba(56, 189, 248, 0.16), transparent 24%), radial-gradient(circle at bottom right, rgba(245, 158, 11, 0.14), transparent 26%)",
        }}
      />

      <div className="relative flex min-h-screen flex-col lg:flex-row items-stretch">
        {/* Left side - Branding/Hero */}
        <div className="flex w-full lg:w-1/2 flex-col justify-center px-8 sm:px-12 lg:px-16 pb-12 lg:pb-0">
          <p className="text-sm uppercase tracking-[0.32em] text-amber-300/90 font-semibold">
            Barefoot Arthemis
          </p>
          <h1 className="mt-6 max-w-lg text-5xl font-bold tracking-tight text-white sm:text-6xl">
            Join our pet store
          </h1>
          <p className="mt-6 max-w-lg text-base leading-8 text-slate-300">
            Create an account to start managing your pet store, track orders, and
            connect with pet lovers everywhere.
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
                  <h2 className="text-3xl font-bold text-white mt-1">Create account</h2>
                </div>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed pl-4">
                Sign up to get started with your pet store dashboard.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  {error}
                </div>
              )}
              {success && (
                <div className="rounded-xl border border-green-400/30 bg-green-500/10 px-4 py-3 text-sm text-green-300">
                  {success}
                </div>
              )}

              <label className="block text-sm">
                <span className="mb-2.5 block text-slate-300 font-medium text-xs uppercase tracking-[0.08em]">
                  Full Name:
                </span>
                <input
                  type="text"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-slate-500/30 bg-slate-700/30 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none transition focus:border-amber-400/60 focus:ring-4 focus:ring-amber-400/20 backdrop-blur-sm"
                />
              </label>

              <label className="block text-sm">
                <span className="mb-2.5 block text-slate-300 font-medium text-xs uppercase tracking-[0.08em]">
                  Username:
                </span>
                <input
                  type="text"
                  name="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Choose a username"
                  className="w-full rounded-xl border border-slate-500/30 bg-slate-700/30 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none transition focus:border-amber-400/60 focus:ring-4 focus:ring-amber-400/20 backdrop-blur-sm"
                />
              </label>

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
                  Phone Number:
                </span>
                <input
                  type="tel"
                  name="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter your phone number"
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
                  placeholder="Create a password"
                  className="w-full rounded-xl border border-slate-500/30 bg-slate-700/30 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none transition focus:border-amber-400/60 focus:ring-4 focus:ring-amber-400/20 backdrop-blur-sm"
                />
              </label>

              <label className="block text-sm">
                <span className="mb-2.5 block text-slate-300 font-medium text-xs uppercase tracking-[0.08em]">
                  Confirm Password:
                </span>
                <input
                  type="password"
                  name="confirmPassword"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  className="w-full rounded-xl border border-slate-500/30 bg-slate-700/30 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none transition focus:border-amber-400/60 focus:ring-4 focus:ring-amber-400/20 backdrop-blur-sm"
                />
              </label>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-5 py-3 text-sm font-bold text-white transition hover:from-amber-600 hover:to-amber-700 shadow-lg shadow-amber-500/40 mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Creating account..." : "Create account"}
              </button>
            </form>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-600/30" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-slate-800/40 px-3 text-slate-500">or sign up with</span>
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
              Sign up with Google
            </button>

            <p className="text-left text-sm text-slate-400 pt-2">
              Already have an account?{" "}
              <Link href="/" className="font-semibold text-amber-400 hover:text-amber-300 transition">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
