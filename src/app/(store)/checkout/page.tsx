"use client";

import { useState } from "react";
import Link from "next/link";

export default function CheckoutPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zip: "",
  });

  const [payment, setPayment] = useState("cod");

  const subtotal = 1980;
  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-white sm:text-3xl">Checkout</h1>
      <p className="mt-1 text-sm text-slate-400">Complete your order.</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          {/* Shipping Info */}
          <div className="rounded-2xl border border-slate-700/30 bg-slate-800/40 p-6 backdrop-blur-xl">
            <h2 className="text-lg font-semibold text-white">Shipping Information</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {[
                { label: "Full Name", key: "name", type: "text" },
                { label: "Email", key: "email", type: "email" },
                { label: "Phone", key: "phone", type: "tel" },
                { label: "ZIP Code", key: "zip", type: "text" },
              ].map((field) => (
                <div key={field.key}>
                  <label className="mb-1.5 block text-xs text-slate-400">{field.label}</label>
                  <input
                    type={field.type}
                    value={form[field.key as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    className="w-full rounded-xl border border-slate-600/30 bg-slate-700/30 px-4 py-2.5 text-sm text-white outline-none transition focus:border-amber-400/60 focus:ring-4 focus:ring-amber-400/20 placeholder:text-slate-500"
                    placeholder={`Enter your ${field.label.toLowerCase()}`}
                  />
                </div>
              ))}
            </div>
            <div className="mt-4">
              <label className="mb-1.5 block text-xs text-slate-400">Address</label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full rounded-xl border border-slate-600/30 bg-slate-700/30 px-4 py-2.5 text-sm text-white outline-none transition focus:border-amber-400/60 focus:ring-4 focus:ring-amber-400/20 placeholder:text-slate-500"
                placeholder="Street address"
              />
            </div>
            <div className="mt-4">
              <label className="mb-1.5 block text-xs text-slate-400">City</label>
              <input
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full rounded-xl border border-slate-600/30 bg-slate-700/30 px-4 py-2.5 text-sm text-white outline-none transition focus:border-amber-400/60 focus:ring-4 focus:ring-amber-400/20 placeholder:text-slate-500"
                placeholder="City"
              />
            </div>
          </div>

          {/* Payment */}
          <div className="rounded-2xl border border-slate-700/30 bg-slate-800/40 p-6 backdrop-blur-xl">
            <h2 className="text-lg font-semibold text-white">Payment Method</h2>
            <div className="mt-4 space-y-3">
              {[
                { value: "cod", label: "Cash on Delivery", desc: "Pay when you receive", icon: "💵", bg: "from-emerald-500/20 to-emerald-600/10", color: "text-emerald-400" },
                { value: "gcash", label: "GCash", desc: "Pay via GCash", icon: "📱", bg: "from-blue-500/20 to-blue-600/10", color: "text-blue-400" },
                { value: "card", label: "Credit/Debit Card", desc: "Visa, Mastercard, etc.", icon: "💳", bg: "from-violet-500/20 to-violet-600/10", color: "text-violet-400" },
              ].map((opt) => (
                <label
                  key={opt.value}
                  className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition ${
                    payment === opt.value
                      ? "border-amber-500/40 bg-amber-500/5"
                      : "border-slate-700/30 bg-slate-800/20 hover:border-slate-600/40"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={opt.value}
                    checked={payment === opt.value}
                    onChange={() => setPayment(opt.value)}
                    className="h-4 w-4 accent-amber-500"
                  />
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${opt.bg} text-lg ${opt.color}`}>
                    {opt.icon}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{opt.label}</p>
                    <p className="text-xs text-slate-500">{opt.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="h-fit rounded-2xl border border-slate-700/30 bg-slate-800/40 p-6 backdrop-blur-xl">
          <h2 className="text-lg font-semibold text-white">Order Summary</h2>
          <div className="mt-5 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Subtotal</span>
              <span className="text-white">₱{subtotal.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Shipping</span>
              <span className="text-emerald-400">Free</span>
            </div>
            <div className="border-t border-slate-600/30 pt-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-200">Total</span>
                <span className="text-xl font-bold text-white">₱{total.toLocaleString()}</span>
              </div>
            </div>
          </div>
          <Link
            href="/order-confirmation"
            className="mt-6 flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-amber-500/30 transition hover:from-amber-600 hover:to-amber-700"
          >
            Place Order
          </Link>
          <Link
            href="/cart"
            className="mt-3 flex w-full items-center justify-center text-xs text-slate-500 transition hover:text-slate-300"
          >
            Back to Cart
          </Link>
        </div>
      </div>
    </div>
  );
}
