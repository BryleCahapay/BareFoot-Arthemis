"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const featuredProducts = [
  { id: 1, name: "Premium Dog Food", price: 850, image: "🐕", badge: "Best Seller" },
  { id: 2, name: "Cat Litter 5L", price: 320, image: "🐈", badge: "" },
  { id: 3, name: "Pet Shampoo 500ml", price: 280, image: "🧴", badge: "Sale" },
  { id: 4, name: "Chew Toy Bone", price: 180, image: "🦴", badge: "New" },
  { id: 5, name: "Bird Cage Large", price: 2500, image: "🦜", badge: "" },
  { id: 6, name: "Fish Flakes 250g", price: 150, image: "🐟", badge: "" },
];

const categories = [
  { name: "Dog Supplies", icon: "🐕", count: 48 },
  { name: "Cat Supplies", icon: "🐈", count: 36 },
  { name: "Bird Essentials", icon: "🦜", count: 22 },
  { name: "Fish & Aquatics", icon: "🐟", count: 18 },
  { name: "Small Pets", icon: "🐰", count: 15 },
  { name: "Pet Grooming", icon: "✂️", count: 27 },
];

export default function HomePage() {
  const [wishlist, setWishlist] = useState<number[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("wishlist");
    if (stored) setWishlist(JSON.parse(stored));
  }, []);

  function toggleWishlist(id: number) {
    setWishlist((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      localStorage.setItem("wishlist", JSON.stringify(next));
      return next;
    });
  }

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative overflow-hidden">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.35em] text-amber-400/80 font-semibold">Barefoot Arthemis</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Everything your{" "}
              <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">pets</span>{" "}
              need
            </h1>
            <p className="mt-4 max-w-lg text-base leading-8 text-slate-400">
              Premium pet supplies, food, toys, and accessories. Quality products for your furry, feathered, and scaly
              friends.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/products"
                className="rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-amber-500/30 transition hover:from-amber-600 hover:to-amber-700"
              >
                Shop Now
              </Link>
              <Link
                href="/products"
                className="rounded-xl border border-slate-600/30 bg-slate-800/40 px-6 py-3 text-sm font-medium text-slate-300 backdrop-blur-sm transition hover:border-slate-500/50 hover:text-white"
              >
                Browse Categories
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Shop by Category</h2>
          <Link href="/products" className="text-sm font-medium text-amber-400 hover:text-amber-300 transition">
            View All →
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-3 md:grid-cols-6">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href="/products"
              className="group flex flex-col items-center rounded-2xl border border-slate-700/30 bg-slate-800/30 p-5 backdrop-blur-sm transition hover:border-slate-600/40 hover:bg-slate-800/50"
            >
              <span className="text-3xl transition group-hover:scale-110">{cat.icon}</span>
              <p className="mt-3 text-center text-xs font-medium text-slate-300">{cat.name}</p>
              <p className="mt-0.5 text-[10px] text-slate-500">{cat.count} items</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Featured Products</h2>
          <Link href="/products" className="text-sm font-medium text-amber-400 hover:text-amber-300 transition">
            View All →
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="group relative rounded-2xl border border-slate-700/30 bg-slate-800/40 p-5 backdrop-blur-xl transition hover:border-slate-600/40 hover:shadow-xl"
            >
              {product.badge && (
                <span className="absolute top-3 left-3 z-10 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-lg">
                  {product.badge}
                </span>
              )}
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`absolute top-3 right-3 z-10 rounded-lg p-1.5 transition ${
                  wishlist.includes(product.id) ? "text-red-400" : "text-slate-500 hover:text-red-400"
                }`}
              >
                <svg className="h-4 w-4" fill={wishlist.includes(product.id) ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
              <Link href={"/products/" + product.id} className="block">
                <div className="flex h-24 w-full items-center justify-center rounded-xl bg-gradient-to-br from-amber-500/10 to-amber-600/5 text-4xl transition group-hover:scale-105">
                  {product.image}
                </div>
                <h3 className="mt-4 text-base font-semibold text-white group-hover:text-amber-400 transition">{product.name}</h3>
                <p className="mt-2 text-lg font-bold text-amber-400">₱{product.price.toLocaleString()}</p>
              </Link>
              <button className="mt-4 w-full rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs font-semibold text-amber-400 transition hover:bg-amber-500/20">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Promo */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="relative overflow-hidden rounded-3xl border border-slate-700/30 bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-8 sm:p-12 backdrop-blur-xl">
          <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-amber-500/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="relative">
            <p className="text-xs uppercase tracking-[0.35em] text-amber-400/80 font-semibold">Special Offer</p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Free shipping on orders over ₱1,000
            </h2>
            <p className="mt-3 max-w-md text-sm text-slate-400">
              Get your pet supplies delivered to your door for free. Offer valid for all registered members.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-amber-500/30 transition hover:from-amber-600 hover:to-amber-700"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/50 bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-amber-600 text-xs font-bold text-white">
                  B
                </div>
                <span className="text-sm font-bold text-white">Barefoot Arthemis</span>
              </div>
              <p className="mt-3 text-xs text-slate-500 leading-relaxed">
                Premium pet supplies for your beloved companions. Quality products, fast delivery.
              </p>
            </div>
            {[
              { title: "Shop", links: ["All Products", "Dog Supplies", "Cat Supplies", "Bird Essentials"] },
              { title: "Account", links: ["My Profile", "Orders", "Cart", "Wishlist"] },
              { title: "Support", links: ["Contact Us", "FAQ", "Shipping Info", "Returns"] },
            ].map((col) => (
              <div key={col.title}>
                <p className="text-xs uppercase tracking-[0.15em] text-slate-400 font-semibold">{col.title}</p>
                <ul className="mt-3 space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <Link href="/products" className="text-xs text-slate-500 transition hover:text-slate-300">
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-10 border-t border-slate-800/50 pt-6 text-center text-[11px] text-slate-600">
            &copy; 2026 Barefoot Arthemis. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
