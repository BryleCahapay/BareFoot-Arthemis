"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const allProducts = [
  { id: 1, name: "Premium Dog Food 5kg", price: 850, image: "🐕", inStock: true },
  { id: 2, name: "Cat Litter 5L", price: 320, image: "🐈", inStock: true },
  { id: 3, name: "Pet Shampoo 500ml", price: 280, image: "🧴", inStock: true },
  { id: 4, name: "Chew Toy Bone", price: 180, image: "🦴", inStock: true },
  { id: 5, name: "Bird Cage Large", price: 2500, image: "🦜", inStock: true },
  { id: 6, name: "Fish Flakes 250g", price: 150, image: "🐟", inStock: true },
  { id: 7, name: "Hamster Wheel", price: 420, image: "🐹", inStock: true },
  { id: 8, name: "Pet Bed Deluxe", price: 1200, image: "🛏️", inStock: true },
  { id: 9, name: "Dog Leash Premium", price: 350, image: "🦮", inStock: true },
  { id: 10, name: "Cat Scratching Post", price: 680, image: "🐾", inStock: false },
  { id: 11, name: "Aquarium Filter", price: 450, image: "🌊", inStock: true },
  { id: 12, name: "Bird Seed Mix 1kg", price: 220, image: "🌱", inStock: true },
];

export default function WishlistPage() {
  const [ids, setIds] = useState<number[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("wishlist");
    if (stored) setIds(JSON.parse(stored));
  }, []);

  const items = allProducts.filter((p) => ids.includes(p.id));

  function removeItem(id: number) {
    setIds((prev) => {
      const next = prev.filter((x) => x !== id);
      localStorage.setItem("wishlist", JSON.stringify(next));
      return next;
    });
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-white sm:text-3xl">My Wishlist</h1>
      <p className="mt-1 text-sm text-slate-400">{items.length} saved item{items.length !== 1 && "s"}</p>

      {items.length === 0 ? (
        <div className="mt-16 flex flex-col items-center justify-center rounded-2xl border border-slate-700/30 bg-slate-800/30 p-16 backdrop-blur-xl">
          <p className="text-5xl">♡</p>
          <p className="mt-4 text-xl font-semibold text-slate-300">Your wishlist is empty</p>
          <p className="mt-1 text-sm text-slate-500">Click the heart icon on any product to save it here.</p>
          <Link
            href="/products"
            className="mt-6 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-amber-500/30 transition hover:from-amber-600 hover:to-amber-700"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="group relative rounded-2xl border border-slate-700/30 bg-slate-800/40 p-5 backdrop-blur-xl transition hover:border-slate-600/40 hover:shadow-xl"
            >
              <button
                onClick={() => removeItem(item.id)}
                className="absolute top-3 right-3 z-10 rounded-lg p-1.5 text-red-400 transition hover:text-red-300"
              >
                <svg className="h-4 w-4" fill="currentColor" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <Link href={"/products/" + item.id} className="block">
                <div className="flex h-28 w-full items-center justify-center rounded-xl bg-gradient-to-br from-amber-500/10 to-amber-600/5 text-5xl transition group-hover:scale-110">
                  {item.image}
                </div>
                <h3 className="mt-4 text-sm font-semibold text-white group-hover:text-amber-400 transition">{item.name}</h3>
                <p className="mt-1 text-lg font-bold text-amber-400">₱{item.price.toLocaleString()}</p>
              </Link>
              <div className="mt-4 flex gap-2">
                <button className="flex-1 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-400 transition hover:bg-amber-500/20">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
