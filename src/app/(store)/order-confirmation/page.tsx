"use client";

import Link from "next/link";

export default function OrderConfirmationPage() {
  const orderId = "#" + Math.random().toString(36).substring(2, 8).toUpperCase();

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-16 text-center">
      <div className="rounded-2xl border border-slate-700/30 bg-slate-800/40 p-8 sm:p-12 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-green-500 text-3xl shadow-lg shadow-emerald-500/30">
          ✓
        </div>
        <h1 className="mt-6 text-2xl font-bold text-white sm:text-3xl">Order Confirmed!</h1>
        <p className="mt-2 text-sm text-slate-400">
          Thank you for your purchase. Your order has been placed successfully.
        </p>

        <div className="mt-8 rounded-xl border border-slate-700/20 bg-slate-800/20 p-4">
          <p className="text-xs text-slate-500">Order ID</p>
          <p className="mt-1 text-lg font-bold text-amber-400">{orderId}</p>
        </div>

        <div className="mt-6 space-y-3 text-sm text-slate-400">
          <p>We&apos;ll send you a confirmation email with your order details.</p>
          <p>Estimated delivery: 3-5 business days</p>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/products"
            className="rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-amber-500/30 transition hover:from-amber-600 hover:to-amber-700"
          >
            Continue Shopping
          </Link>
          <Link
            href="/profile"
            className="rounded-xl border border-slate-600/30 bg-slate-800/40 px-6 py-3 text-sm font-medium text-slate-300 backdrop-blur-sm transition hover:border-slate-500/50 hover:text-white"
          >
            View Orders
          </Link>
        </div>
      </div>
    </div>
  );
}
