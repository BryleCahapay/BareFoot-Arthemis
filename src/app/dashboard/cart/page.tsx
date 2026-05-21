"use client";

import { useState } from "react";

const initialItems = [
  { id: 1, name: "Premium Dog Food", category: "Food", price: 850, qty: 2 },
  { id: 2, name: "Pet Shampoo 500ml", category: "Grooming", price: 280, qty: 1 },
  { id: 3, name: "Chew Toy Bone", category: "Toys", price: 180, qty: 3 },
  { id: 4, name: "Cat Litter 5L", category: "Supplies", price: 320, qty: 1 },
];

export default function CartPage() {
  const [items, setItems] = useState(initialItems);

  function removeItem(id: number) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  function updateQty(id: number, delta: number) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    );
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal >= 1000 ? 0 : 150;
  const total = subtotal + shipping;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">Cart</h1>
        <p className="mt-1 text-sm text-slate-400">
          {items.length} item{items.length !== 1 && "s"} selected
        </p>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-700/30 bg-slate-800/30 p-16 backdrop-blur-xl">
          <p className="text-4xl">⊞</p>
          <p className="mt-4 text-lg font-medium text-slate-300">Your cart is empty</p>
          <p className="mt-1 text-sm text-slate-500">Add some products to get started.</p>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Items */}
          <div className="lg:col-span-2 space-y-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 rounded-2xl border border-slate-700/30 bg-slate-800/40 p-4 backdrop-blur-xl transition hover:border-slate-600/40 sm:p-5"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 text-xl font-bold text-amber-400">
                  {item.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-white sm:text-base">{item.name}</h3>
                  <p className="text-xs text-slate-500">{item.category}</p>
                  <p className="mt-1 text-sm font-bold text-amber-400">₱{item.price.toLocaleString()}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center rounded-lg border border-slate-600/30 bg-slate-700/20">
                    <button
                      onClick={() => updateQty(item.id, -1)}
                      className="px-2.5 py-1.5 text-sm text-slate-400 transition hover:text-white"
                    >
                      −
                    </button>
                    <span className="min-w-[2ch] px-2 text-center text-sm font-medium text-white">
                      {item.qty}
                    </span>
                    <button
                      onClick={() => updateQty(item.id, 1)}
                      className="px-2.5 py-1.5 text-sm text-slate-400 transition hover:text-white"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="rounded-lg p-2 text-slate-500 transition hover:bg-red-500/10 hover:text-red-400"
                  >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="h-fit rounded-2xl border border-slate-700/30 bg-slate-800/40 p-6 backdrop-blur-xl">
            <h2 className="text-lg font-semibold text-white">Order Summary</h2>
            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Subtotal</span>
                <span className="text-white">₱{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Shipping</span>
                <span className="text-white">
                  {shipping === 0 ? (
                    <span className="text-emerald-400">Free</span>
                  ) : (
                    `₱${shipping.toLocaleString()}`
                  )}
                </span>
              </div>
              {subtotal < 1000 && (
                <p className="text-[11px] text-slate-500">
                  Add ₱{(1000 - subtotal).toLocaleString()} more for free shipping
                </p>
              )}
              <div className="border-t border-slate-600/30 pt-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-200">Total</span>
                  <span className="text-xl font-bold text-white">₱{total.toLocaleString()}</span>
                </div>
              </div>
            </div>
            <button className="mt-6 w-full rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-amber-500/30 transition hover:from-amber-600 hover:to-amber-700">
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
