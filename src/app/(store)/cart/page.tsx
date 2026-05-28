"use client";

import { useState } from "react";
import Link from "next/link";

const initialItems = [
  { id: 1, name: "Premium Dog Food 5kg", price: 850, qty: 2, image: "🐕" },
  { id: 2, name: "Pet Shampoo 500ml", price: 280, qty: 1, image: "🧴" },
  { id: 3, name: "Chew Toy Bone", price: 180, qty: 3, image: "🦴" },
  { id: 4, name: "Cat Litter 5L", price: 320, qty: 1, image: "🐈" },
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

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col items-center justify-center rounded-lg border border-[#e0d5c8] bg-white p-16">
          <p className="text-5xl">🛒</p>
          <p className="mt-4 text-xl font-semibold text-[#3d3229]/80">Your cart is empty</p>
          <p className="mt-1 text-sm text-[#6b5a4a]">Looks like you haven&apos;t added anything yet.</p>
          <Link
            href="/products"
            className="mt-6 rounded-lg bg-[#8B7355] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#7a644a]"
          >
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-[#3d3229] sm:text-3xl">Shopping Cart</h1>
      <p className="mt-1 text-sm text-[#6b5a4a]">
        {items.length} item{items.length !== 1 && "s"} in your cart
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 rounded-lg border border-[#e0d5c8] bg-white p-4 transition hover:border-[#8B7355]/50 sm:p-5"
            >
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-[#f5f0eb] text-3xl">
                {item.image}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-[#3d3229] sm:text-base">{item.name}</h3>
                <p className="mt-1 text-sm font-bold text-[#8B7355]">₱{item.price.toLocaleString()}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center rounded-lg border border-[#e0d5c8] bg-white">
                  <button
                    onClick={() => updateQty(item.id, -1)}
                    className="px-2.5 py-1.5 text-sm text-[#6b5a4a] transition hover:text-[#3d3229]"
                  >
                    −
                  </button>
                  <span className="min-w-[2ch] px-2 text-center text-sm font-medium text-[#3d3229]">{item.qty}</span>
                  <button
                    onClick={() => updateQty(item.id, 1)}
                    className="px-2.5 py-1.5 text-sm text-[#6b5a4a] transition hover:text-[#3d3229]"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  className="rounded-lg p-2 text-[#6b5a4a] transition hover:bg-[#ede6dc] hover:text-[#3d3229]"
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="h-fit rounded-lg border border-[#e0d5c8] bg-white p-6">
          <h2 className="text-lg font-semibold text-[#3d3229]">Order Summary</h2>
          <div className="mt-5 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#6b5a4a]">Subtotal</span>
              <span className="text-[#3d3229]">₱{subtotal.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#6b5a4a]">Shipping</span>
              <span className="text-[#3d3229]">
                {shipping === 0 ? (
                  <span className="text-[#8B7355]">Free</span>
                ) : (
                  `₱${shipping.toLocaleString()}`
                )}
              </span>
            </div>
            {subtotal < 1000 && (
              <p className="text-[11px] text-[#8B7355]/70">
                Add ₱{(1000 - subtotal).toLocaleString()} more for free shipping
              </p>
            )}
            <div className="border-t border-[#e0d5c8] pt-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#3d3229]/80">Total</span>
                <span className="text-xl font-bold text-[#8B7355]">₱{total.toLocaleString()}</span>
              </div>
            </div>
          </div>
          <Link
            href="/products"
            className="mt-4 flex w-full items-center justify-center rounded-lg border border-[#e0d5c8] px-5 py-2.5 text-xs font-medium text-[#6b5a4a] transition hover:bg-[#ede6dc] hover:text-[#3d3229]"
          >
            Continue Shopping
          </Link>
          <Link
            href="/checkout"
            className="mt-3 flex w-full items-center justify-center rounded-lg bg-[#8B7355] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#7a644a]"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
