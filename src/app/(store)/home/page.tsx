"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const products = [
  { id: 1, name: "Tomi", price: 110, image: "/images/products/tomi.png", badge: "Best Seller" },
  { id: 2, name: "Whiskas", price: 95, image: "/images/products/whiskas.png", badge: "Sale" },
  { id: 3, name: "Pedigree", price: 120, image: "/images/products/pedigree.png", badge: "" },
  { id: 4, name: "Royal Canin", price: 250, image: "/images/products/royal-canin.png", badge: "Premium" },
  { id: 5, name: "Cesar", price: 85, image: "/images/products/cesar.png", badge: "" },
  { id: 6, name: "Friskies", price: 100, image: "/images/products/friskies.png", badge: "Popular" },
  { id: 7, name: "Alpo", price: 130, image: "/images/products/alpo.png", badge: "" },
  { id: 8, name: "Sheba", price: 70, image: "/images/products/sheba.png", badge: "New" },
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
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#e0d5c8] bg-gradient-to-b from-[#ede6dc] to-[#f5f0eb]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(139,115,85,0.06),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#e0d5c8] bg-white/60 px-4 py-1.5 text-xs text-[#8B7355]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8B7355]" />
            Open daily — Free shipping over ₱1,000
          </div>
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            <span className="text-[#3d3229]">Your pets deserve the </span>
            <span className="bg-gradient-to-r from-[#8B7355] to-[#a0896b] bg-clip-text text-transparent">
              best
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#6b5a4a]">
            Premium pet food, treats, and accessories delivered straight to your door.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Link
              href="/products"
              className="rounded-lg bg-[#8B7355] px-8 py-3 text-sm font-bold text-white shadow-xl shadow-[#8B7355]/30 transition hover:bg-[#7a644a]"
            >
              Shop All Products
            </Link>
            <Link
              href="/products"
              className="rounded-lg border border-[#e0d5c8] px-8 py-3 text-sm font-medium text-[#6b5a4a] transition hover:border-[#8B7355] hover:text-[#8B7355]"
            >
              Browse Categories
            </Link>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8B7355]/70">Products</p>
            <h2 className="mt-2 text-2xl font-bold text-[#3d3229] sm:text-3xl">Featured Items</h2>
          </div>
          <Link
            href="/products"
            className="hidden text-sm font-medium text-[#6b5a4a] transition hover:text-[#8B7355] sm:block"
          >
            View All &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="group relative flex flex-col rounded-xl border border-[#e0d5c8] bg-white p-4 transition-all duration-300 hover:border-[#8B7355]/50 hover:shadow-[0_0_30px_-12px_rgba(139,115,85,0.25)]"
            >
              {product.badge && (
                <span className="absolute left-3 top-3 z-10 rounded-md bg-[#8B7355] px-2.5 py-0.5 text-[10px] font-bold text-white">
                  {product.badge}
                </span>
              )}
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`absolute right-3 top-3 z-10 rounded-md p-1.5 transition ${
                  wishlist.includes(product.id) ? "text-red-500" : "text-[#6b5a4a] hover:text-red-500"
                }`}
              >
                <svg className="h-4 w-4" fill={wishlist.includes(product.id) ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>

              <Link href={"/products/" + product.id} className="flex flex-1 flex-col">
                <div className="flex aspect-square w-full items-center justify-center overflow-hidden rounded-lg bg-gradient-to-b from-[#f5f0eb] to-[#ede6dc] shadow-inner transition duration-300 group-hover:scale-105">
                  {product.image.startsWith("/") ? (
                    <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                  ) : (
                    <span className="text-5xl">{product.image}</span>
                  )}
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-[#3d3229]">{product.name}</h3>
                  <span className="text-xs text-[#8B7355]/60">★★★★★</span>
                </div>
                <p className="mt-1 text-lg font-bold text-[#3d3229]">₱{product.price}</p>
              </Link>

              <button className="mt-4 w-full cursor-pointer rounded-lg bg-[#8B7355] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#7a644a] active:scale-95">
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        {/* Mobile View All */}
        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/products"
            className="inline-block rounded-lg border border-[#e0d5c8] px-8 py-3 text-sm font-medium text-[#6b5a4a] transition hover:border-[#8B7355] hover:text-[#8B7355]"
          >
            View All Products &rarr;
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#e0d5c8] bg-[#ede6dc] py-12">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#8B7355] text-xs font-bold text-white">
              B
            </div>
            <span className="text-sm font-bold text-[#3d3229]">BAREFOOT ARTHEMIS</span>
          </div>
          <p className="mt-4 text-xs text-[#8B7355]/60">&copy; 2026 Barefoot Arthemis. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
