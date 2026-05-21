"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

const allProducts = [
  { id: 1, name: "Premium Dog Food 5kg", category: "Dog Food", price: 850, image: "🐕", badge: "Best Seller" },
  { id: 2, name: "Cat Litter 5L", category: "Cat Supplies", price: 320, image: "🐈", badge: "" },
  { id: 3, name: "Pet Shampoo 500ml", category: "Grooming", price: 280, image: "🧴", badge: "Sale" },
  { id: 4, name: "Chew Toy Bone", category: "Toys", price: 180, image: "🦴", badge: "New" },
  { id: 5, name: "Bird Cage Large", category: "Bird Supplies", price: 2500, image: "🦜", badge: "" },
  { id: 6, name: "Fish Flakes 250g", category: "Fish Supplies", price: 150, image: "🐟", badge: "" },
  { id: 7, name: "Hamster Wheel", category: "Small Pets", price: 420, image: "🐹", badge: "" },
  { id: 8, name: "Pet Bed Deluxe", category: "Accessories", price: 1200, image: "🛏️", badge: "Premium" },
  { id: 9, name: "Dog Leash Premium", category: "Accessories", price: 350, image: "🦮", badge: "" },
  { id: 10, name: "Cat Scratching Post", category: "Cat Supplies", price: 680, image: "🐾", badge: "" },
  { id: 11, name: "Aquarium Filter", category: "Fish Supplies", price: 450, image: "🌊", badge: "" },
  { id: 12, name: "Bird Seed Mix 1kg", category: "Bird Supplies", price: 220, image: "🌱", badge: "" },
];

const categories = ["All", "Dog Food", "Cat Supplies", "Bird Supplies", "Fish Supplies", "Grooming", "Toys", "Accessories", "Small Pets"];

export default function ProductsPageWrapper() {
  return (
    <Suspense>
      <ProductsPage />
    </Suspense>
  );
}

function ProductsPage() {
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [selectedCat, setSelectedCat] = useState("All");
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

  const filtered = allProducts.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = selectedCat === "All" || p.category === selectedCat;
    return matchSearch && matchCat;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold text-white sm:text-3xl">All Products</h1>
        <p className="text-sm text-slate-400">Browse our collection of pet supplies and accessories.</p>
      </div>

      <div className="mt-6 flex items-center gap-2 rounded-xl border border-slate-700/30 bg-slate-800/40 px-4 py-2.5 backdrop-blur-sm max-w-md">
        <svg className="h-4 w-4 shrink-0 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="w-full bg-transparent text-sm text-slate-300 outline-none placeholder:text-slate-500"
        />
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCat(cat)}
            className={`rounded-xl px-4 py-2 text-xs font-medium transition ${
              selectedCat === cat
                ? "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                : "bg-slate-800/40 text-slate-400 border border-slate-700/30 hover:border-slate-600/40 hover:text-slate-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((product) => (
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
                wishlist.includes(product.id)
                  ? "text-red-400"
                  : "text-slate-500 hover:text-red-400"
              }`}
            >
              <svg className="h-4 w-4" fill={wishlist.includes(product.id) ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
            <Link href={"/products/" + product.id} className="block">
              <div className="flex h-28 w-full items-center justify-center rounded-xl bg-gradient-to-br from-amber-500/10 to-amber-600/5 text-5xl transition group-hover:scale-110">
                {product.image}
              </div>
              <h3 className="mt-4 text-sm font-semibold text-white group-hover:text-amber-400 transition">{product.name}</h3>
              <p className="mt-0.5 text-xs text-slate-500">{product.category}</p>
              <p className="mt-2 text-lg font-bold text-amber-400">₱{product.price.toLocaleString()}</p>
            </Link>
            <button className="mt-4 w-full rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs font-semibold text-amber-400 transition hover:bg-amber-500/20">
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-16 text-center">
          <p className="text-4xl">🔍</p>
          <p className="mt-4 text-lg font-medium text-slate-300">No products found</p>
          <p className="mt-1 text-sm text-slate-500">Try a different search or category.</p>
        </div>
      )}
    </div>
  );
}
